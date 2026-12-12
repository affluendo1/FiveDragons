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
        state = 'updated'
        refresh.click()
        expect(rows).to_have_count(4)
        expect(rows.nth(1)).to_have_attribute('aria-pressed','true')
        expect(username).to_have_value('Alina')
        expect(month).to_have_value('2026-12')
        expect(preview).to_contain_text('Alina')
        assert len(requests)==2 and len(set(requests))==1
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
        assert len(requests)==6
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
        page.get_by_role('button',name='Open saved review').click()
        expect(page.locator('.grade-table')).to_be_visible()
        assert not errors, errors
        print(width,'import and refresh passed',flush=True)
        page.close()
