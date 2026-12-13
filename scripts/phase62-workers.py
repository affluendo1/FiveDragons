"""Serve a build below /FiveDragons/ and exercise all three review engines."""
import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument('--chromium')
parser.add_argument('--build', type=Path, default=Path('test-results/rehearsal'))
options=parser.parse_args()
with TemporaryDirectory() as docroot, sync_playwright() as pw:
    (Path(docroot)/'FiveDragons').symlink_to(options.build.resolve(strict=True),target_is_directory=True)
    class Handler(SimpleHTTPRequestHandler):
        def __init__(self,*args):
            super().__init__(*args,directory=docroot)
        def log_message(self,*args):
            pass
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        url='http://127.0.0.1:'+str(server.server_port)+'/FiveDragons/'
        browser=pw.chromium.launch(executable_path=options.chromium,args=['--no-sandbox','--disable-dev-shm-usage'])
        for engine,mode in [('18-lite','balanced'),('19-lite','deep'),('19-full','fast')]:
            page=browser.new_page()
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
            page.goto(url,wait_until='domcontentloaded')
            page.locator('[data-mode=review]').filter(visible=True).first.click()
            page.locator('[data-action=settings]').filter(visible=True).first.click()
            page.locator('#review-engine-picker').select_option(engine)
            page.locator('[data-setting=reviewMode]').select_option(mode)
            page.keyboard.press('Escape')
            page.locator('[data-action=review-new]').click()
            page.locator('[data-import-source=pgn]').click()
            page.locator('#review-import-pgn textarea').fill('1. f3 e5 2. g4 Qh4# 0-1')
            page.get_by_role('button', name='Preview PGN').click()
            page.get_by_role('button', name='Start Game Review').click()
            expect(page.locator('.grade-table')).to_be_visible(timeout=120000)
            name=page.locator('#review-engine-model').text_content()
            assert engine.replace('-',' ').lower() in name.lower(),name
            assert not errors,errors
            print(name,mode,'passed',flush=True)
            page.close()
        browser.close()
        server.shutdown()
