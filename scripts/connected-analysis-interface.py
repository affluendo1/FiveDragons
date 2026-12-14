"""Exercise the desktop board and progressive Spectrum with a real browser engine."""

import argparse
import json
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:8863/")
parser.add_argument("--chromium")
parser.add_argument("--observe-only", action="store_true")
args = parser.parse_args()


def start(browser, width, height, mode):
    page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
    prefs = json.dumps({"mode": mode, "reviewMode": "fast", "motion": False})
    page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1'," + json.dumps(prefs) + ")")
    page.goto(args.url, wait_until="domcontentloaded")
    return page


def board_bounds(board):
    box = board.bounding_box()
    assert box is not None
    return tuple(round(box[key]) for key in ("x", "y", "width", "height"))


def board_layout(board):
    return board.evaluate("""board => [...board.closest('.board-area').children].map(child =>
        [child.id || child.className, Math.round(child.getBoundingClientRect().height)])""")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
    page = start(browser, 1366, 768, "deep")
    page.evaluate(r"""() => {
        window.spectrumFrames = [];
        const stack = document.getElementById('spectrum-stack');
        const record = () => {
            const coverage = stack.querySelector('.spectrum-coverage')?.textContent;
            const match = coverage?.match(/(\d+) of (\d+) legal moves.*Depth (\d+)/);
            if (!match) return;
            const [, count, legal, depth] = match.map(Number);
            const linesStatus = document.getElementById('engine-state').dataset.state;
            const frame = {count, legal, depth, linesStatus, ms: Math.round(performance.now())};
            const last = window.spectrumFrames.at(-1);
            if (!last || depth !== last.depth || count !== last.count) window.spectrumFrames.push(frame);
        };
        new MutationObserver(record).observe(stack, {subtree:true, childList:true});
        record();
    }""")
    page.locator("#position-tab-spectrum").click()
    page.wait_for_function("spectrumFrames.some(frame => frame.count === frame.legal && frame.depth >= 4)", timeout=25000)
    frames = page.evaluate("spectrumFrames")
    print("Deep Spectrum", json.dumps(frames))
    if not args.observe_only:
        complete = next(frame for frame in frames if frame["count"] == frame["legal"])
        assert frames[0]["count"] < frames[0]["legal"], frames
        assert frames[0]["ms"] < complete["ms"], frames
        assert complete["linesStatus"] == "Refining", frames
    page.close()

    for width, height in ((1366, 768), (1024, 600), (900, 550)):
        page = start(browser, width, height, "fast")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        at = page.locator
        board = at("#table")
        expect(board).to_be_visible()
        page.evaluate("document.fonts.ready")
        before = board_bounds(board)
        before_layout = board_layout(board)
        at("#position-tab-spectrum").click()
        expect(at("button.spectrum-slot").first).to_be_visible(timeout=12000)
        disclosure = at(".spectrum-ranked summary")
        disclosure.click()
        expect(at(".spectrum-ranked")).to_have_attribute("open", "")
        for square in ("f2", "f3", "e7", "e5", "g2", "g4"):
            at(f'#table [data-square="{square}"]').click()
        expect(at("#board-alert")).to_contain_text("can force mate", timeout=12000)
        selected = at('#position-dock [aria-selected="true"]').inner_text()
        at("#board-alert").click()
        expect(at("#tactics-card")).to_have_attribute("aria-selected", "true")
        at('#tactics-stack [data-action="tactic-demo"]').first.click()
        expect(at("#tactic-preview")).to_be_visible()
        after = board_bounds(board)
        page.mouse.move(after[0] + 30, after[1] + 30)
        page.mouse.wheel(0, 1600)
        page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
        window_scroll = page.evaluate("window.scrollY")
        print(width, height, "analysis", {"before": before, "after": after, "tab": selected, "scroll": window_scroll})
        if not args.observe_only:
            assert selected == "Spectrum", selected
            assert before == after == board_bounds(board), (before, after, before_layout, board_layout(board))
            assert window_scroll == 0
            assert after[1] >= 0 and after[1] + after[3] <= height and after[3] >= 200
        at('[data-mode="play"]').filter(visible=True).first.click()
        play_board = board_bounds(at("#play-table"))
        if not args.observe_only:
            expect(at('[data-match="flip"]')).to_be_in_viewport()
            assert play_board[1] + play_board[3] <= height, play_board
            assert page.evaluate("window.scrollY") == 0
        if width == 1024 and not args.observe_only:
            at('[data-mode="review"]').filter(visible=True).first.click()
            at('[data-action="review-new"]').click()
            at('[data-import-source="pgn"]').click()
            at("#review-import-pgn textarea").fill("1. f3 e5 2. g4 Qh4# 0-1")
            page.get_by_role("button", name="Preview PGN").click()
            page.get_by_role("button", name="Start Game Review").click()
            expect(at(".grade-table")).to_be_visible(timeout=60000)
            at('[data-action="review-start"]').filter(visible=True).first.click()
            review_board = board_bounds(board)
            assert review_board[2] == review_board[3], review_board
            key = at("#review-arrow-key")
            key.evaluate("key => key.hidden = true")
            assert board_bounds(board) == review_board
            key.evaluate("key => key.hidden = false")
            assert board_bounds(board) == review_board
            pane = at("#analysis-workspace .details")
            pane.evaluate("pane => pane.scrollTop = pane.scrollHeight")
            assert board_bounds(board) == review_board, review_board
            assert review_board[1] + review_board[3] <= height, review_board
            assert page.evaluate("window.scrollY") == 0
        assert not errors, errors
        page.close()
    browser.close()
