"""Capture a timed browser review and rendered ordinary text for the comparative fixture."""
import argparse
import json
from time import perf_counter
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:8863/")
parser.add_argument("--chromium")
parser.add_argument("--plain", action="store_true")
parser.add_argument("--released", action="store_true", help="Collect output from the uninstrumented approved baseline")
parser.add_argument("--output", type=Path, required=True)
args = parser.parse_args()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1366, "height": 900}, reduced_motion="reduce")
    page.add_init_script("""localStorage.setItem('bestmove-chess.preferences.v1',
        JSON.stringify({reviewMode:'fast', mode:'fast', motion:false, coachPersonality:'analytical'}))""")
    page.goto(args.url + "?review-debug=1&coach-debug=1" + ("&coach-language=plain" if args.plain else ""))
    at = page.locator
    at("[data-mode=review]").filter(visible=True).first.click()
    at("[data-action=review-new]").click()
    at("[data-import-source=pgn]").click()
    at("#review-import-pgn textarea").fill(Path("tests/fixtures/connected-coach/comparative.pgn").read_text())
    page.get_by_role("button", name="Preview PGN").click()
    started = perf_counter()
    page.get_by_role("button", name="Start Game Review").click()
    expect(at(".grade-table")).to_be_visible(timeout=90000)
    elapsed = (perf_counter() - started) * 1000
    trace = [] if args.released else page.evaluate("window.bestMoveReviewDiagnostics()")
    if not args.released:
        assert len([row for row in trace if row["kind"] == "decision"]) == 40
        assert any(row["kind"] == "search" and row["source"] == "worker" and row["lines"] for row in trace)
    at("[data-action=review-start]").filter(visible=True).first.click()
    results = []
    for ply in (27, 28, 34, 35, 36, 37):
        at(f'[data-ply="{ply}"]').filter(visible=True).first.click()
        heading = at("#review-selection .grade-heading").inner_text()
        prose = at("#review-selection .grade-reason").inner_text()
        if at("#review-selection .coach-inspector summary").count():
            at("#review-selection .coach-inspector summary").click()
            expect(at("#review-selection .coach-inspector pre")).to_contain_text("version")
            inspector = json.loads(at("#review-selection .coach-inspector pre").inner_text())
        else:
            inspector = None
        if args.plain:
            clean = page.evaluate(
                """async text => !(await import('/pavilion/coach-language.js')).containsChessNotation(text)""", prose
            )
            assert clean, prose
        results.append({"ply": ply, "heading": heading, "text": prose, "coach": inspector})
    args.output.write_text(json.dumps({"wallMs": elapsed, "trace": trace, "rendered": results}, indent=2) + "\n")
    browser.close()
