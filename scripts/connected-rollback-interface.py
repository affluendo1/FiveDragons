"""Reopen an annotated 2.1 saved review on the approved 2.0 build at the same origin."""
import argparse
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--current', type=Path, required=True)
parser.add_argument('--rollback', type=Path, required=True)
parser.add_argument('--chromium', required=True)
args = parser.parse_args()
current, rollback = args.current.resolve(), args.rollback.resolve()
for build in (current, rollback):
    if not (build / 'index.html').is_file():
        parser.error(f'Missing built app at {build}')

class Build(SimpleHTTPRequestHandler):
    root = current
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(self.root), **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *_):
        pass

server = ThreadingHTTPServer(('127.0.0.1', 0), Build)
Thread(target=server.serve_forever, daemon=True).start()
pgn = '[White "Rollback White"]\n[Black "Rollback Black"]\n[Result "0-1"]\n[TimeControl "300+3"]\n\n1. f3 {[%clk 0:04:59] [%emt 0:00:04]} e5 2. g4 Qh4# 0-1'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1366, 'height': 900}, reduced_motion='reduce')
    page.goto(f'http://127.0.0.1:{server.server_port}/?review-debug=1')
    at = page.locator
    at('[data-mode=review]').filter(visible=True).first.click()
    at('[data-action=review-new]').click()
    at('[data-import-source=pgn]').click()
    at('#review-import-pgn textarea').fill(pgn)
    page.get_by_role('button', name='Preview PGN').click()
    page.get_by_role('button', name='Start Game Review').click()
    expect(at('.grade-table')).to_be_visible(timeout=60000)
    at('#review-library-back').click()
    expect(at('.library-card-open')).to_have_count(1)
    Build.root = rollback
    page.reload()
    at('[data-mode=review]').filter(visible=True).first.click()
    expect(at('.library-card-open')).to_have_count(1)
    at('.library-card-open').click()
    # A 2.0 engine must never trust 5.1 grades. Reanalyse the original
    # PGN through the old version's normal incompatibility flow.
    resume = at('#review-resume')
    expect(resume).to_have_text('Reanalyse with current settings')
    expect(at('#review-error')).to_contain_text('different engine, model or search setting')
    resume.click()
    expect(at('.grade-table')).to_be_visible(timeout=60000)
    at('#review-library-back').click()
    at('.library-menu summary').click()
    with page.expect_download() as download:
        page.get_by_role('button', name='Export PGN').click()
    text = download.value.path().read_text(encoding='utf-8-sig').strip()
    assert text == pgn, text
    print('2.0 approved build reanalysed a 2.1 saved review and exported the original %clk/%emt PGN without byte changes')
    browser.close()
server.shutdown()
