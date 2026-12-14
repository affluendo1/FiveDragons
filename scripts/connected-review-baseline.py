"""Capture a timed browser review and rendered ordinary text for the comparative fixture."""
import argparse
import json
from time import perf_counter
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:8863/")
parser.add_argument("--chromium")
parser.add_argument("--mode", choices=("fast", "balanced", "deep"), default="fast")
parser.add_argument("--fixture", type=Path, default=Path("tests/fixtures/connected-coach/comparative.pgn"))
parser.add_argument("--plies", type=int, default=40)
parser.add_argument("--probes", default="27,28,34,35,36,37")
parser.add_argument("--restore", action="store_true", help="Time a saved review reopening after reload")
parser.add_argument("--warm-raw", action="store_true", help="Regrade warm raw records in this disposable browser context")
parser.add_argument("--plain", action="store_true")
parser.add_argument("--explain", action="store_true", help="Verify rendered Explain and step controls on the comparative fixture")
parser.add_argument("--released", action="store_true", help="Collect output from the uninstrumented approved baseline")
parser.add_argument("--output", type=Path, required=True)
args = parser.parse_args()
if args.warm_raw and (args.released or not args.restore):
    parser.error("--warm-raw requires an instrumented review and --restore")
if args.explain and (not args.plain or args.fixture.name != "comparative.pgn"):
    parser.error("--explain requires --plain and the comparative fixture")

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1366, "height": 900}, reduced_motion="reduce")
    prefs = {"reviewMode": args.mode, "mode": args.mode, "motion": False, "coachPersonality": "analytical"}
    page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1'," + json.dumps(json.dumps(prefs)) + ")")
    page.goto(args.url + "?review-debug=1&coach-debug=1" + ("&coach-language=plain" if args.plain else ""))
    at = page.locator
    expect(at('[data-setting="reviewMode"]')).to_have_value(args.mode)
    at("[data-mode=review]").filter(visible=True).first.click()
    at("[data-action=review-new]").click()
    at("[data-import-source=pgn]").click()
    at("#review-import-pgn textarea").fill(args.fixture.read_text())
    page.get_by_role("button", name="Preview PGN").click()
    started = perf_counter()
    page.get_by_role("button", name="Start Game Review").click()
    expect(at(".grade-table")).to_be_visible(timeout=90000)
    elapsed = (perf_counter() - started) * 1000
    trace = [] if args.released else page.evaluate("window.bestMoveReviewDiagnostics()")
    if not args.released:
        assert len([row for row in trace if row["kind"] == "decision"]) == args.plies
        assert any(row["kind"] == "search" and row["source"] == "worker" and row["lines"] for row in trace)
    at("[data-action=review-start]").filter(visible=True).first.click()
    results = []
    for ply in map(int, args.probes.split(",")):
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
    if args.explain:
        at('[data-ply="35"]').filter(visible=True).first.click()
        selection = at("#review-selection")
        original = selection.locator(".grade-reason").inner_text()
        at('[data-action="review-explain"]').click()
        expect(selection.locator(".grade-reason")).to_contain_text("opens a line from the queen")
        evidence = selection.locator(".review-explain-evidence")
        expect(evidence.locator("button").first).to_have_text("18. Nxc5")
        assert evidence.locator("h4").inner_text() in ("Played line", "Possible continuation")
        expect(evidence.locator('[data-explain-step="1"]')).to_have_attribute("aria-current", "step")
        if evidence.locator("button").count() > 1:
            evidence.locator("button").last.click()
            expect(evidence.locator("button").last).to_have_attribute("aria-current", "step")
            expect(evidence.locator("button").last).to_be_focused()
            evidence.locator("button").first.click()
            expect(selection.locator(".grade-reason")).to_contain_text("opens a line from the queen")
        assert page.evaluate("""async text => !(await import('/pavilion/coach-language.js')).containsChessNotation(text)""",
                             selection.locator(".grade-reason").inner_text())
        at('[data-action="review-next"]').click()
        expect(evidence).to_have_count(0)
        expect(selection.locator(".grade-reason")).to_have_text(original)
        at('[data-ply="40"]').filter(visible=True).first.click()
        at('[data-action="review-explain"]').click()
        expect(evidence.locator('button')).to_have_count(4)
        expect(evidence.locator('[data-explain-step="4"]')).to_have_attribute("aria-current", "step")
        expect(selection.locator(".grade-reason")).to_contain_text("White gained 4 points of material")
        evidence.locator('[data-explain-step="1"]').click()
        expect(selection.locator(".grade-reason")).to_have_text("White captures the queen.")
        for square in ("a6", "f1"):
            at(f'#table [data-square="{square}"]').click()
        expect(at('[data-action="review-next"]')).to_contain_text("Resume")
        at('[data-action="review-next"]').click()
        expect(evidence.locator('[data-explain-step="1"]')).to_have_attribute("aria-current", "step")
        evidence.locator('[data-explain-step="4"]').click()
        expect(selection.locator(".grade-reason")).to_contain_text("White gained 4 points of material")
        at('[data-ply="39"]').filter(visible=True).first.click()
        expect(evidence).to_have_count(0)
    memory = page.evaluate("performance.memory?.usedJSHeapSize ?? null")
    saved = None
    if args.restore:
        at("#review-library-back").click()
        expect(at(".library-card-open")).to_have_count(1)
        page.reload()
        at("[data-mode=review]").filter(visible=True).first.click()
        started = perf_counter()
        at(".library-card-open").click()
        expect(at(".grade-table")).to_be_visible(timeout=10000)
        saved = {"wallMs": (perf_counter() - started) * 1000,
                 "searches": 0 if args.released else sum(row["kind"] == "search" for row in page.evaluate("window.bestMoveReviewDiagnostics()"))}
        assert saved["searches"] == 0
    raw = None
    if args.warm_raw:
        # Keep the raw searches and create a derived-version miss in this test context.
        changed = page.evaluate("""() => new Promise((resolve, reject) => {
            const request = indexedDB.open('bestmove-review', 2);
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                const db = request.result;
                const tx = db.transaction(['games', 'library-index', 'library-payload'], 'readwrite');
                tx.objectStore('library-index').clear();
                tx.objectStore('library-payload').clear();
                const cursor = tx.objectStore('games').openCursor();
                let count = 0;
                cursor.onsuccess = () => {
                    const item = cursor.result;
                    if (!item) return;
                    if (item.value.raw?.length) {
                        item.update({...item.value, modelKey: 'benchmark-invalidated-derived-result'});
                        count++;
                    }
                    item.continue();
                };
                tx.oncomplete = () => { db.close(); resolve(count); };
                tx.onerror = () => { db.close(); reject(tx.error); };
            };
        })""")
        assert changed == 1
        page.reload()
        at("[data-mode=review]").filter(visible=True).first.click()
        at("[data-action=review-new]").click()
        at("[data-import-source=pgn]").click()
        at("#review-import-pgn textarea").fill(args.fixture.read_text())
        page.get_by_role("button", name="Preview PGN").click()
        started = perf_counter()
        page.get_by_role("button", name="Start Game Review").click()
        expect(at(".grade-table")).to_be_visible(timeout=90000)
        duration = (perf_counter() - started) * 1000
        cached = page.evaluate("window.bestMoveReviewDiagnostics()")
        raw = {"wallMs": duration, "cacheHits": sum(row.get("source") == "raw-cache" for row in cached),
               "workerSearches": sum(row.get("source") == "worker" for row in cached)}
        assert raw["cacheHits"] > 0
    args.output.write_text(json.dumps({"mode": args.mode, "fixture": str(args.fixture), "wallMs": elapsed,
                                      "jsHeapBytes": memory, "savedRestore": saved, "warmRaw": raw, "trace": trace,
                                      "rendered": results}, indent=2) + "\n")
    browser.close()
