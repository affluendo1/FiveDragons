"""Additional offline preflight on a served build, including real file events and downloads."""
import argparse
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:8863/')
parser.add_argument('--chromium')
args = parser.parse_args()
game = '[White "Preflight"]\n[Black "Visitor"]\n[Result "0-1"]\n\n1. f3 e5 2. g4 Qh4# 0-1'

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium)
    for width in [1366, 390, 320]:
        page = browser.new_page(viewport={'width': width, 'height': 800}, reduced_motion='reduce')
        page.set_default_timeout(10000)
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1',JSON.stringify({reviewMode:'fast', mode:'fast', motion:false}))")
        errors = []
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        page.goto(args.url)
        at = page.locator
        for square in ['e2', 'e4']:
            at('#table [data-square='+square+']').press('Enter')
        expect(at('#turn')).to_contain_text('Opponent to move')
        at('#line-stack .candidate').nth(1).click()
        expect(at('#preview-caption')).not_to_be_empty()
        at('#position-tab-spectrum').click()
        at('.spectrum-ranked summary').click(timeout=30000)
        expect(at('.spectrum-move').nth(1)).to_be_visible()
        # Repaint in the same event task, before the queued toggle can run.
        for opened in [False, True]:
            at('.spectrum-ranked summary').evaluate("""summary => {
                summary.click();
                const style = document.querySelector('[data-setting=pieces]');
                style.value = style.value === 'outline' ? 'classic' : 'outline';
                style.dispatchEvent(new Event('change', { bubbles: true }));
            }""")
            expect(at('.spectrum-ranked')).to_have_js_property('open', opened)
        at('.spectrum-move').nth(1).click()
        expect(at('#preview-caption')).not_to_be_empty()
        at('[data-mode=play]').filter(visible=True).first.click()
        at('#new-match [name=opponent]').select_option('local')
        at('#new-match [type=submit]').click()
        for square in ['d2','d4','d7','d5']:
            at('#play-table [data-square='+square+']').click()
        expect(at('#play-history')).to_contain_text('d5')
        at('[data-match=prev]').click()
        at('[data-match=last]').click()
        at('[data-mode=review]').filter(visible=True).first.click()
        at('[data-action=review-new]').click()
        transfer = page.evaluate_handle("""pgn => {
            const dt = new DataTransfer();
            dt.items.add(new File([pgn], 'sample.pgn', {type:'application/x-chess-pgn'}));
            return dt;
        }""", game)
        at('#review-import-pgn textarea').dispatch_event('drop', {'dataTransfer':transfer})
        expect(at('#review-import-preview')).to_contain_text('Preflight')
        page.get_by_role('button', name='Start Game Review').click()
        expect(at('.grade-table')).to_be_visible(timeout=60000)
        at('#review-library-back').click()
        at('.library-menu summary').click()
        with page.expect_download() as download:
            page.get_by_role('button',name='Export PGN').click()
        assert download.value.path().read_text(encoding='utf-8-sig').strip() == game
        at('.library-menu summary').click()
        page.get_by_role('button',name='Reanalyse',exact=True).click()
        expect(at('.grade-table')).to_be_visible(timeout=60000)
        at('#review-library-back').click()
        expect(at('.library-card-open')).to_have_count(1)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert not errors, errors
        print(width, 'Analyse, Spectrum, Play, drop, export, reanalysis and deduplication passed', flush=True)
        page.close()
    browser.close()
