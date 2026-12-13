"""Verify returning from an unsaved experiment using the visible review controls."""
import argparse
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:8863/FiveDragons/")
parser.add_argument("--chromium")
args = parser.parse_args()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
    for width in (1366, 390, 320):
        page = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce",
                                has_touch=width < 600, is_mobile=width < 600)
        page.add_init_script("""localStorage.setItem('bestmove-chess.preferences.v1',
            JSON.stringify({reviewMode:'fast', mode:'fast', motion:false, coachPersonality:'analytical'}))""")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(args.url, wait_until="domcontentloaded")
        at = page.locator

        def action(name):
            at(f'[data-action="{name}"]').filter(visible=True).first.click()

        at('[data-mode="review"]').filter(visible=True).first.click()
        action("review-new")
        at('[data-import-source="pgn"]').click()
        at('#review-import-pgn textarea').fill('[Result "*"]\n\n1. e4 {[%clk 0:03:01.5] [%emt 0:00:04.5]} e5 {[%clk 0:02:57]} 2. Nf3 Nc6 3. Bb5 *')
        page.get_by_role("button", name="Preview PGN").click()
        page.get_by_role("button", name="Start Game Review").click()
        expect(at(".grade-table")).to_be_visible(timeout=90000)
        action("review-start")
        first = at('[data-action="first"]').filter(visible=True).first
        if first.is_enabled():
            first.click()
        action("next")
        expect(at("#review-selection .grade-heading")).to_contain_text("e4")
        clock = lambda side: at(f'#{"analysis-bottom" if side == "w" else "analysis-top"} .seat-clock')
        expect(clock("w")).to_have_text("3:01.5")
        expect(clock("w")).to_have_attribute("aria-label", "Recorded time after last move: 3:01.5. Recorded time spent on this move: 0:04.5")
        expect(clock("b")).to_have_text("—")
        original = at("#review-selection").inner_text()
        eval_label = at("#eval-rail").get_attribute("aria-label")
        for square in ("c7", "c5"):
            at(f'#table [data-square="{square}"]').click()
        expect(at('[data-action="review-next"]').filter(visible=True).first).to_contain_text("Resume")
        expect(clock("w")).to_have_text("—")
        expect(clock("b")).to_have_text("—")
        action("previous")
        expect(at("#review-selection")).to_have_text(original, use_inner_text=True)
        assert at("#eval-rail").get_attribute("aria-label") == eval_label
        expect(at(".review-history-branch")).to_have_count(0)
        expect(clock("w")).to_have_text("3:01.5")
        action("next")
        expect(clock("b")).to_have_text("2:57")
        action("previous")

        # Leaving Review must hide its compact slots. Re-enter the same game.
        for mode in ("position", "review", "play", "review", "position", "review"):
            at(f'[data-mode="{mode}"]').filter(visible=True).first.click()
            if mode != "review":
                for slot in ("game-review", "review-card-slot", "review-mobile-replay", "review-tape-slot"):
                    expect(at(f"#{slot}")).to_be_hidden()
                assert at("#eval-rail").evaluate("rail => rail.parentElement.id") == "analysis-board-body"
                assert at("#review-transport").evaluate("rail => rail.parentElement.id") == "review-transport-home"
            else:
                expect(at("#game-review")).to_be_visible()
        if width < 600:
            page.set_viewport_size({"width": 900, "height": width})
            at('[data-mode="position"]').filter(visible=True).first.click()
            expect(at("#review-card-slot")).to_be_hidden()
            page.set_viewport_size({"width": width, "height": 900})
            at('[data-mode="review"]').filter(visible=True).first.click()
            expect(at("#review-selection .grade-heading")).to_contain_text("e4")
        assert not errors, errors
        page.close()
        print(f"{width}px branch navigation, tab transitions and applicable rotation passed")
    browser.close()
