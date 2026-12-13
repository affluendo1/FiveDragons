"""Deterministic browser checks. All external provider responses here are fixtures."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:8863/')
parser.add_argument('--chromium')
parser.add_argument('--screenshots', type=Path)
args = parser.parse_args()
pgn = '''[Event "Archive fixture"]
[White "Ada"]
[Black "Turing"]
[WhiteElo "1700"]
[BlackElo "1710"]
[Result "1/2-1/2"]
[Date "2026.12.02"]
[TimeControl "300+3"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 1/2-1/2'''

def game(i):
    name = 'Alina' if i == 1 else ('W'*70 if i == 3 else 'Player'+str(i))
    return dict(url='https://www.chess.com/game/live/'+str(987600+i), pgn=pgn.replace('Ada',name),
                rules='chess', end_time=1796270000-i)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium)
    for width in [1366,390,320]:
        page = browser.new_page(viewport={'width':width,'height':780},reduced_motion='reduce',is_mobile=width<600)
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1',JSON.stringify({reviewMode:'fast',motion:false}))")
        errors, requests, pending = [], [], []
        page.on('pageerror',lambda e:errors.append(str(e)))
        def archive(route):
            requests.append(route.request.url)
            if state == 'wait':
                pending.append(route)
            elif state == 'offline':
                route.abort()
            elif state == 'limited':
                route.fulfill(status=429)
            else:
                games = {'initial':[1,2,3,3]+list(range(4,23)), 'updated':[0,1,2,3], 'empty':[]}[state]
                route.fulfill(json=dict(games=[game(i) for i in games]))
        page.route('https://api.chess.com/**',archive)
        page.route('https://lichess.org/**',lambda r:r.fulfill(body=pgn,content_type='application/x-chess-pgn'))
        page.goto(args.url)
        page.locator('[data-mode=review]').filter(visible=True).first.click()
        new = page.locator('[data-action=review-new]')
        new.click()
        dialog = page.locator('#review-import-dialog')
        def capture(name):
            assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth')
            if args.screenshots:
                args.screenshots.mkdir(exist_ok=True,parents=True)
                dialog.screenshot(path=str(args.screenshots/f'{name}-{width}.png'))
        refresh = page.locator('#review-refresh')
        status = page.locator('#review-import-status')
        preview = page.locator('#review-import-preview')
        rows = page.locator('.import-game')
        find = page.get_by_role('button',name='Find games')
        expect(refresh).to_be_hidden()
        capture('notation')
        notation=page.locator('#review-import-pgn textarea')
        submit=page.get_by_role('button',name='Preview PGN')
        notation.fill('1. e4 e5 2. Qh9 *')
        submit.click()
        expect(status).not_to_be_empty()
        expect(preview).to_be_empty()
        notation.fill('[Variant "Atomic"]\n'+pgn)
        submit.click()
        expect(status).to_contain_text('unsupported')
        notation.fill('1. d4 d5 *')
        submit.click()
        expect(status).to_contain_text('unfinished')
        notation.fill('\n\n'.join([pgn]*101))
        submit.click()
        expect(status).to_contain_text('100 games')
        notation.fill('\n\n'.join(pgn.replace('Ada','Paste'+str(i)) for i in range(22)))
        submit.click()
        page.get_by_role('button',name='Show more games').click()
        rows.last.click()
        expect(preview).to_contain_text('Paste21')
        upload=page.locator('#review-import-pgn [type=file]')
        upload.set_input_files(dict(name='large.pgn',mimeType='text/plain',buffer=b' '*4000001))
        expect(status).to_contain_text('4 MB')
        upload.set_input_files(dict(name='game.pgn',mimeType='text/plain',buffer=pgn.encode()))
        expect(preview).to_contain_text('Ada')
        chess = page.locator('[data-import-source=chesscom]')
        chess.focus()
        page.keyboard.press('Enter')
        username = page.locator('#review-import-chesscom [name=username]')
        expect(username).to_be_focused()
        month = page.locator('[name=month]')
        username.fill('Alina')
        month.fill('2026-12')
        capture('archive')
        state = 'initial'
        find.click()
        expect(rows).to_have_count(20)
        page.get_by_role('button',name='Show more games').click()
        expect(rows).to_have_count(22)
        expect(rows.first).to_contain_text('1700')
        expect(rows.first).to_contain_text('300+3')
        rows.first.click()
        expect(preview).to_contain_text('Alina')
        # An old result cannot take ownership of the in-flight refresh.
        state = 'wait'
        with page.expect_request('https://api.chess.com/**'):
            refresh.click()
        expect(page.locator('#review-import-results')).to_have_attribute('inert','')
        rows.last.evaluate('b=>b.click()')
        expect(preview).to_contain_text('Alina')
        expect(refresh).to_be_disabled()
        username.fill('another-user')
        expect(rows).to_have_count(0)
        expect(preview).to_be_empty()
        expect(find).to_be_enabled()
        for r in pending:
            r.fulfill(json=dict(games=[game(3)]))
        pending.clear()
        username.fill('Alina')
        state='initial'
        find.click()
        expect(rows).to_have_count(20)
        rows.first.click()
        expect(preview).to_contain_text('Alina')
        state = 'updated'
        refresh.click()
        expect(rows).to_have_count(4)
        expect(rows.nth(1)).to_have_attribute('aria-pressed','true')
        expect(username).to_have_value('Alina')
        expect(month).to_have_value('2026-12')
        expect(preview).to_contain_text('Alina')
        assert len(requests)==4 and len(set(requests))==1
        capture('games')
        for state, phrase in [('limited','rate limiting'),('offline','reach')]:
            refresh.click()
            expect(status).to_contain_text(phrase)
            expect(preview).to_contain_text('Alina')
            expect(refresh).to_be_enabled()
        state = 'empty'
        refresh.click()
        expect(status).to_contain_text('No matching')
        expect(rows).to_have_count(0)
        expect(preview).to_be_empty()
        state = 'wait'
        with page.expect_request('https://api.chess.com/**'):
            refresh.click()
        expect(refresh).to_be_disabled()
        refresh.evaluate('b=>b.click()')
        assert len(requests)==8
        page.locator('[data-import-source=lichess]').click()
        for r in pending:
            r.fulfill(json=dict(games=[game(3)]))
        pending.clear()
        page.locator('#review-import-lichess [name=url]').fill('yyznGmXs')
        find.click()
        expect(preview).to_contain_text('Ada')
        refresh.click()
        expect(refresh).to_be_enabled()
        expect(preview).to_contain_text('Ada')
        capture('link')
        # A username request must keep its own selection across refresh.
        page.locator('#review-import-lichess [name=url]').fill('')
        page.locator('#review-import-lichess [name=username]').fill('Tester')
        with page.expect_request('**/api/games/user/Tester?*'):
            find.click()
        expect(preview).to_contain_text('Ada')
        with page.expect_request('**/api/games/user/Tester?*'):
            refresh.click()
        expect(refresh).to_be_enabled()
        expect(preview).to_contain_text('Ada')
        expect(page.locator('#review-import-lichess [name=username]')).to_have_value('Tester')
        chess.click()
        with page.expect_request('https://api.chess.com/**'):
            find.click()
        page.keyboard.press('Escape')
        expect(dialog).to_be_hidden()
        expect(new).to_be_focused()
        for r in pending:
            r.fulfill(json=dict(games=[game(1)]))
        new.click()
        expect(refresh).to_be_hidden()
        expect(preview).to_be_empty()
        chess.click()
        username.fill('Alina')
        month.fill('2026-12')
        state='updated'
        find.click()
        rows.nth(1).click()
        page.get_by_role('button',name='Start Game Review').click()
        expect(page.locator('.grade-table')).to_be_visible(timeout=40000)
        page.locator('#review-library-back').click()
        new.click()
        chess.click()
        username.fill('Alina')
        month.fill('2026-12')
        find.click()
        expect(rows.nth(1)).to_contain_text('Saved')
        rows.nth(1).click()
        existing = page.get_by_role('button',name='Open saved review')
        expect(existing).to_be_visible()
        # Pause a real IndexedDB transaction notification until refresh fails.
        # A newer selection must detach the previous lookup independently.
        page.evaluate("""() => {
          const original=IDBDatabase.prototype.transaction;
          window.postpone=() => {
            window.releaseLookup=null;
            IDBDatabase.prototype.transaction=function(...args) {
              const tx=original.apply(this,args);
              if(args[0]==='library-index' && args[1]==='readonly'){
                IDBDatabase.prototype.transaction=original;
                Object.defineProperty(tx,'oncomplete',{set(fn){
                  tx.addEventListener('complete',()=>{window.releaseLookup=fn});
                }});
              }
              return tx;
            };
          };
        }""")
        for replace in [True,False]:
            page.evaluate('postpone()')
            rows.nth(1).click()
            page.wait_for_function('typeof window.releaseLookup==="function"')
            expect(existing).to_have_count(0)
            if replace:
                rows.nth(2).click()
                expect(preview).to_contain_text('Player2')
            else:
                state='offline'
                refresh.click()
                expect(status).to_contain_text('previous results')
            page.evaluate('releaseLookup()')
            if replace:
                expect(existing).to_have_count(0)
            else:
                expect(existing).to_be_visible()
        existing.click()
        expect(page.locator('.grade-table')).to_be_visible()
        assert not errors, errors
        print(width,'import and refresh passed',flush=True)
        page.close()
