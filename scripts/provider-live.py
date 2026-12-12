"""Genuine browser requests only. Use an isolated browser with no accounts."""
import argparse
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--chromium')
parser.add_argument('--url', default='http://127.0.0.1:8863/')
parser.add_argument('--proxy')
parser.add_argument('--identified-client', action='store_true', help='Separate API diagnostic, not ordinary browser verification')
parser.add_argument('--only',choices=['chesscom','lichess','direct'])
parser.add_argument('--test-proxy-ca', action='store_true')
parser.add_argument('--chess', default='hikaru')
parser.add_argument('--month', default='')
parser.add_argument('--lichess', default='DrNykterstein')
parser.add_argument('--game', default='yyznGmXs')
args = parser.parse_args()
with sync_playwright() as pw:
    proxy = dict(server=args.proxy, bypass='127.0.0.1') if args.proxy else None
    browser = pw.chromium.launch(executable_path=args.chromium, proxy=proxy)
    failed = []
    for src, fields in [('lichess', dict(url=args.game)), ('lichess', dict(username=args.lichess)),
                        ('chesscom', dict(username=args.chess, month=args.month))]:
        if args.only and args.only != ('direct' if 'url' in fields else src):
            continue
        ua = 'BestMove/2.0.0 (https://github.com/affluendo1/FiveDragons)' if args.identified_client else None
        page = browser.new_page(ignore_https_errors=bool(proxy and args.test_proxy_ca),user_agent=ua)
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1',JSON.stringify({reviewMode:'fast',motion:false}))")
        page.on('response', lambda r: print(r.status, r.url, flush=True) if r.url.startswith('https:') else None)
        page.on('requestfailed', lambda r: print(r.failure, r.url, flush=True))
        try:
            page.goto(args.url)
            page.locator('[data-mode=review]').filter(visible=True).first.click()
            page.locator('[data-action=review-new]').click()
            page.locator(f'[data-import-source={src}]').click()
            for key, value in fields.items():
                page.locator(f'#review-import-{src} [name={key}]').fill(value)
            page.get_by_role('button', name='Find games').click()
            busy = page.locator('#review-import-results')
            expect(busy).to_have_attribute('aria-busy','false',timeout=25000)
            if page.locator('.import-game').count():
                page.locator('.import-game').first.click()
            start = page.get_by_role('button', name='Start Game Review')
            expect(start).to_be_enabled(timeout=3000)
            first = page.locator('.library-players').first.inner_text()
            page.locator('#review-refresh').click()
            expect(busy).to_have_attribute('aria-busy','false',timeout=25000)
            expect(start).to_be_enabled()
            assert page.locator('.library-players').first.inner_text() == first
            assert not page.locator('#review-import-status').inner_text().startswith(('Could','The request','No matching','Lichess','Chess.com'))
            start.click()
            expect(page.locator('.grade-table')).to_be_visible(timeout=120000)
            page.locator('#review-library-back').click()
            expect(page.locator('.library-card-open')).to_have_count(1)
            page.reload()
            page.locator('[data-mode=review]').filter(visible=True).first.click()
            page.locator('.library-card-open').click()
            expect(page.locator('.grade-table')).to_be_visible(timeout=5000)
            print(src,fields,'retrieved, refreshed, reviewed, saved and reopened',flush=True)
        except Exception as e:
            print(src,fields,page.locator('#review-import-status').text_content(timeout=2000),str(e)[:130],flush=True)
            failed.append((src, fields))
        finally:
            page.close()
    if failed:
        raise SystemExit(str(failed))
