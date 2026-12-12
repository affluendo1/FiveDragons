"""One loopback origin and one real IndexedDB across compile-time rollbacks."""
import argparse, json, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--chromium')
args = parser.parse_args()
candidate = Path('test-results/coach-test-only')
ordinary = Path('dist')
for directory in [candidate,ordinary]:
    assert (directory/'index.html').exists()
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args):
        super().__init__(*args,directory=str(active))
    def log_message(self,*args):
        pass
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()

def home(page):
    page.locator('[data-mode=review]').filter(visible=True).first.click()
    expect(page.locator('#review-home')).to_be_visible()

def start(page, fixture='tests/fixtures/intelligence/nd3.pgn'):
    page.locator('[data-action=review-new]').click()
    page.locator('[data-import-source=pgn]').click()
    page.locator('#review-import-pgn textarea').fill(Path(fixture).read_text())
    page.get_by_role('button', name='Preview PGN').click()
    page.get_by_role('button', name='Start Game Review').click()

def open_move(page):
    expect(page.locator('.grade-table')).to_be_visible(timeout=60000)
    table = page.locator('.grade-table').inner_text()
    page.locator('[data-action=review-start]').filter(visible=True).first.click()
    page.locator('[data-ply="22"]').filter(visible=True).first.click()
    text = page.locator('#review-selection .grade-reason')
    expect(text).to_contain_text('Bxg1')
    return table,text.get_attribute('data-coach-variant'),text.inner_text()

with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as p:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base='http://127.0.0.1:'+str(server.server_port)+'/'
    browser=p.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage'])
    for width,height in [(1366,900),(390,844),(320,640)]:
        page=browser.new_page(viewport={'width':width,'height':height},is_mobile=width<700,has_touch=width<700)
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1',JSON.stringify({reviewMode:'fast',mode:'fast',motion:false,coachPersonality:'analytical'}))")
        outcomes=[]
        for i,active in enumerate([ordinary,candidate,ordinary,candidate]):
            page.goto(base+('?coach-debug=1' if i in [1,2] else ''))
            home(page)
            if not i:
                start(page)
            else:
                page.locator('.library-card-open').first.click()
            result=open_move(page)
            assert result[1].startswith('v5.') == (active==candidate),result
            outcomes.append(result)
            inspector=page.locator('#review-selection .coach-inspector')
            if i in [1,2]:
                inspector.locator('summary').focus()
                page.keyboard.press('Enter')
                pre=inspector.locator('pre')
                expect(pre).to_contain_text('discovered-recovery')
                trace=json.loads(pre.inner_text())
                assert trace['text']==result[2] and ('catalogue' in trace)==(active==candidate)
                assert 'Benchmark White' not in pre.inner_text()
            else:
                expect(page.locator('.coach-inspector')).to_have_count(0)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert outcomes[:2]==outcomes[2:] and outcomes[0][0]==outcomes[1][0] and not errors
        print(width, 'saved scorecard and exact rollback', [r[1] for r in outcomes],flush=True)
        page.goto(base+'?coach-debug=1')
        home(page)
        start(page,'tests/fixtures/analysis-cases/converted-mate.pgn')
        expect(page.locator('.grade-table')).to_be_visible(timeout=30000)
        summary=page.locator('#review-coach-summary')
        expect(summary).to_have_attribute('data-coach-scenario','narrative.short-mate')
        expect(summary).to_contain_text('Qg7#')
        assert not errors and page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        print(width,'short-mate summary',summary.inner_text(),flush=True)
        page.close()
    browser.close()
    server.shutdown()
