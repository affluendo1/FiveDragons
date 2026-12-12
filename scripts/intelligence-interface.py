import argparse
import json
import time
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:8852/")
parser.add_argument("--chromium", default=None)
parser.add_argument("--startup-only", action="store_true")
options = parser.parse_args()

PGN = '[White "Alex"]\n[Black "Sam"]\n[Result "0-1"]\n\n1. f3 e5 2. g4 Qh4# 0-1'
def import_game(page, pgn):
    page.locator('.position-button').click()
    page.locator('#scroll-input').fill(pgn)
    page.locator('[data-action=import]').click()
    expect(page.locator('#scroll-dialog')).not_to_be_visible()

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=options.chromium, args=['--no-sandbox', '--disable-dev-shm-usage'])
    for width, height in [(1366, 900), (390, 844), (320,640)]:
        touch = width < 700
        page = browser.new_page(viewport={'width':width, 'height':height}, is_mobile=touch, has_touch=touch)
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1',JSON.stringify({reviewMode:'fast',mode:'fast',tactics:true}))")
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        start = time.perf_counter()
        page.goto(options.url, wait_until='domcontentloaded')
        expect(page.locator('#table .square')).to_have_count(64)
        elapsed = round((time.perf_counter() - start) * 1000)
        session = page.context.new_cdp_session(page)
        session.send('Performance.enable')
        metrics = {item['name']: item['value'] for item in session.send('Performance.getMetrics')['metrics']}
        print(width, 'board_ms', elapsed, 'initial_js_heap_bytes', int(metrics['JSHeapUsedSize']), flush=True)
        if options.startup_only:
            page.close()
            continue
        page.locator('#analysis-workspace [data-action=openings]').filter(visible=True).first.click()
        page.locator('#opening-search').fill('B90 Najdorf')
        result = page.locator('.opening-result').first
        expect(result).to_be_visible()
        result.locator('summary').click()
        result.get_by_role('button',name='Load in Analyse').click()
        expect(page.locator('#board-opening')).to_contain_text('Najdorf')
        expect(page.locator('#study-banner')).to_be_visible()
        page.locator('#study-banner button').click()
        expect(page.locator('#board-opening')).to_be_hidden()
        import_game(page, '1. f3 e5 2. g4')
        page.locator('#tactics-card').click()
        tactic = page.locator('.tactical-episode').filter(has_text='Qh4#').first
        expect(tactic).to_be_visible(timeout=30000)
        main = page.locator('#table').inner_html()
        tactic.get_by_role('button',name='Demonstrate').click()
        expect(page.locator('#tactic-preview')).to_be_visible()
        page.locator('#tactic-next').click()
        expect(page.locator('#tactic-caption')).to_contain_text('Qh4#')
        assert main == page.locator('#table').inner_html()
        page.locator('[data-action=tactic-reset]').click()
        expect(page.locator('#tactic-caption')).to_contain_text('Starting position')
        page.locator('#tactic-play').click()
        expect(page.locator('#tactic-caption')).to_contain_text('Qh4#')
        page.locator('#tactic-study').click()
        expect(page.locator('#study-banner')).to_be_visible()
        expect(page.locator('#turn')).to_contain_text('Checkmate')
        page.locator('#study-banner button').click()
        page.locator('[data-mode=review]').filter(visible=True).first.click()
        page.locator('[data-action=review-new]').click()
        page.locator('[data-import-source=pgn]').click()
        page.locator('#review-import-pgn textarea').fill(PGN)
        page.get_by_role('button', name='Preview PGN').click()
        page.get_by_role('button', name='Start Game Review').click()
        expect(page.locator('.grade-table')).to_be_visible(timeout=60000)
        expect(page.locator('#board-opening')).to_be_visible()
        page.locator('.review-classifications summary').click()
        assert page.locator('.grade-table tbody tr:visible').count() >= 11
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('[data-action=review-start]').filter(visible=True).first.click()
        expect(page.locator('#review-selection .grade-reason')).to_be_visible()
        for voice in ['analytical', 'enthusiastic', 'uninterested', 'uninterested-but-interested']:
            page.evaluate("""voice => { const field = document.querySelector('[data-setting=coachPersonality]'); field.value = voice; field.dispatchEvent(new Event('change', {bubbles:true})); }""", voice)
            expect(page.locator('#review-selection .grade-reason')).to_have_attribute('data-coach-personality', voice)
        assert not errors, errors
        print(width,'opening explorer, preview isolation, playback, review and layout verified',flush=True)
        page.close()
    browser.close()
