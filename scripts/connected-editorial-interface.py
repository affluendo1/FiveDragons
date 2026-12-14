"""Capture authored and fallback coaching from real reviews in the isolated Vite preview or the approved release."""
import argparse
import json
import subprocess
from pathlib import Path
from time import perf_counter

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:8873/")
parser.add_argument("--chromium", required=True)
parser.add_argument("--output", type=Path, required=True)
parser.add_argument("--mode", choices=("fast", "balanced", "deep"))
parser.add_argument("--fixture", type=Path, default=Path("tests/fixtures/connected-coach/comparative.pgn"))
parser.add_argument("--plies", type=int, default=40)
parser.add_argument("--plain", action="store_true", help="Test the ordinary and Explain fallbacks without authored candidates")
parser.add_argument("--production", action="store_true", help="Check approved DOM identities without preview APIs")
args = parser.parse_args()
if args.production:
    if args.plain:
        parser.error("A production check must use the installed catalogue")
    policy = json.loads(Path("release/policy.json").read_text())
    assert policy["mode"] == "connected-coach"
    receipts = {row["id"]: row["rowFingerprint"] for row in policy["authorisations"]}

fixture = args.fixture.read_text()
configurations = [
    ("fast", "analytical", "both"),
    ("balanced", "enthusiastic", "w"),
    ("deep", "uninterested", "b"),
    ("fast", "uninterested-but-interested", "both"),
]
sessions = []

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
    for mode, voice, viewer in configurations:
        if args.mode and args.mode != mode:
            continue
        page = browser.new_page(viewport={"width": 1366, "height": 900}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        prefs = json.dumps({"reviewMode": mode, "mode": mode, "motion": False, "coachPersonality": voice})
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1'," + json.dumps(prefs) + ")")
        page.goto(args.url if args.production else args.url + "?coach-language=" + ("plain" if args.plain else "bible51") + "&review-debug=1&coach-debug=1")
        at = page.locator
        at("[data-mode=review]").filter(visible=True).first.click()
        at("[data-action=review-new]").click()
        at("[data-import-source=pgn]").click()
        at("#review-import-pgn textarea").fill(fixture)
        page.get_by_role("button", name="Preview PGN").click()
        start = perf_counter()
        page.get_by_role("button", name="Start Game Review").click()
        expect(at(".grade-table")).to_be_visible(timeout=90000)
        engine_ms = round((perf_counter() - start) * 1000)
        if args.production:
            expect(at(".edition")).to_have_text("2.1.0")
            assert page.evaluate("typeof window.bestMoveReviewDiagnostics === 'undefined'")
            assert not at(".coach-inspector, .review-editorial-status").count()
        else:
            trace = page.evaluate("window.bestMoveReviewDiagnostics()")
            assert len([item for item in trace if item["kind"] == "decision"]) == args.plies
        at("[data-action=review-start]").filter(visible=True).first.click()
        at("#review-side").select_option(viewer, force=True)
        reason = at("#review-selection .grade-reason")
        explain = at("[data-action=review-explain]")
        rows = []

        def snapshot():
            if reason.count() == 0:
                return None
            return reason.evaluate("""p => ({text:p.textContent, id:p.dataset.coachVariant,
                catalogue:p.dataset.coachCatalogue ?? null, fingerprint:p.dataset.coachFingerprint ?? null, ordinaryId:p.dataset.ordinaryVariant ?? null,
                projection:p.dataset.coachProjection ?? null, rowFingerprint:p.dataset.coachRowFingerprint ?? null,
                evidence:p.dataset.coachEvidence ?? null, personality:p.dataset.coachPersonality})""")

        for ply in range(1, args.plies + 1):
            at(f'[data-ply="{ply}"]').filter(visible=True).first.click()
            ordinary = snapshot()
            expect(explain).to_be_enabled()
            explain.click()
            expect(explain).to_have_attribute("aria-pressed", "true")
            expect(at(".review-explain-evidence")).to_be_visible()
            detail = snapshot()
            if ply == 24 and args.fixture.name == "comparative.pgn":
                assert ordinary and detail
                expect(at('#table [data-square="c5"]')).to_have_attribute("aria-label", "c5, black bishop")
                if args.plain or not detail["fingerprint"]:
                    assert "bishop" in detail["text"].lower() and "knight" in detail["text"].lower(), detail
                    assert detail["text"] != ordinary["text"]
            if ordinary and ordinary["fingerprint"] and detail and detail["fingerprint"]:
                assert ordinary["id"] == detail["ordinaryId"], (ply, ordinary, detail)
                assert ordinary["projection"] == detail["projection"]
                assert ordinary["evidence"] == detail["evidence"]
                assert len(ordinary["rowFingerprint"]) == len(detail["rowFingerprint"]) == 64
            for result in (ordinary, detail):
                if result:
                    assert result["personality"] == voice
                    if args.production and result["fingerprint"]:
                        assert result["catalogue"] == policy["catalogueFingerprint"]
                        assert receipts[result["id"]] == result["rowFingerprint"]
                    if not args.production:
                        assert page.evaluate("""async text => (await import('/pavilion/coach-language.js')).safeProse(text)""", result["text"])
            rows.append({"ply": ply, "ordinary": ordinary, "explain": detail})
            explain.click()
            expect(explain).to_have_attribute("aria-pressed", "false")
            assert snapshot() == ordinary

        if args.plain:
            assert all(not card["fingerprint"] for row in rows for card in (row["ordinary"], row["explain"]) if card)
        else:
            assert any(row["ordinary"] and row["ordinary"]["fingerprint"] for row in rows), rows[:3]
            assert any(row["explain"] and row["explain"]["fingerprint"] for row in rows)
        if voice == "uninterested" and args.plies == 40:
            assert any(not row["ordinary"] and row["explain"] for row in rows), "Silent ordinary turns never explained"
        if voice == "analytical" and args.plies == 40:
            at('[data-ply="1"]').filter(visible=True).first.click()
            anchor = snapshot()
            for square in ("c7", "c5"):
                at(f'#table [data-square="{square}"]').click()
            expect(at("[data-action=review-next]")).to_have_text("Resume")
            explain.click()
            expect(at(".review-explain-evidence")).to_be_visible()
            assert snapshot()
            at("[data-action=review-next]").click()
            assert snapshot() == anchor

        at("#review-library-back").click()
        expect(at(".library-card-open")).to_have_count(1)
        page.reload()
        at("[data-mode=review]").filter(visible=True).first.click()
        start = perf_counter()
        at(".library-card-open").click()
        expect(at(".grade-table")).to_be_visible(timeout=15000)
        restore_ms = round((perf_counter() - start) * 1000)
        if args.production:
            at("[data-action=review-start]").filter(visible=True).first.click()
            at("#review-side").select_option(viewer, force=True)
            at('[data-ply="1"]').filter(visible=True).first.click()
            assert snapshot() == rows[0]["ordinary"]
            texts = [card["text"] for row in rows for card in (row["ordinary"], row["explain"]) if card]
            subprocess.run(["node", "--input-type=module", "-e", """
              import {safeProse} from './pavilion/coach-language.js';
              import {readFileSync} from 'node:fs';
              for (const text of JSON.parse(readFileSync(0))) if (!safeProse(text)) throw Error(text);
            """], input=json.dumps(texts), text=True, check=True)
        else:
            assert not any(row["kind"] == "search" for row in page.evaluate("window.bestMoveReviewDiagnostics()"))
        assert not errors, errors
        sessions.append({"fixture": args.fixture.name, "mode": mode, "voice": voice, "viewer": viewer, "reviewMs": engine_ms, "restoreMs": restore_ms,
                         "searches": None if args.production else sum(item["kind"] == "search" for item in trace), "rows": rows})
        args.output.write_text(json.dumps(sessions, indent=2) + "\n")
        print(mode, voice, viewer, engine_ms, "ms", flush=True)
        page.close()
    browser.close()
