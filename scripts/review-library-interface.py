import argparse
import time
from playwright.sync_api import sync_playwright, expect

pgn = '[Event "Browser fixture"]\n[White "Ada"]\n[Black "Turing"]\n[Result "*"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 *'
parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:8852/')
parser.add_argument('--chromium')
parser.add_argument('--screenshots')
parser.add_argument('--inspect', action='store_true')
target = parser.add_mutually_exclusive_group()
target.add_argument('--candidate', action='store_true')
target.add_argument('--approved', action='store_true')
options = parser.parse_args()
base = options.url + ('?coach-debug=1' if options.inspect else '')

def inspect_coach(page, consumer, ply):
    panel = page.locator('#review-selection .coach-inspector')
    if not options.inspect:
        expect(panel).to_have_count(0)
        return
    summary = panel.locator('summary')
    summary.focus()
    page.keyboard.press('Enter')
    pre = panel.locator('pre')
    expected = 'approved' if options.approved else 'test-only' if options.candidate else None
    expect(pre).to_contain_text(expected or 'v4.2 default')
    import json
    trace = json.loads(pre.inner_text())
    assert trace.get('catalogue', {}).get('mode') == expected
    assert trace['consumer'] == consumer and trace['ply'] == ply
    assert trace['text'] == page.locator('#review-selection .grade-reason').inner_text()
    assert 'Ada' not in pre.inner_text() and 'Turing' not in pre.inner_text()
    assert not any(v['id'].startswith('test.') for v in trace['chosen'])
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    with page.expect_download() as item:
        panel.get_by_role('button', name='Export diagnostic JSON').click()
    assert json.loads(item.value.path().read_text()) == trace
    summary.click()
    print('Inspector',page.viewport_size['width'],consumer,ply,trace['branch'],flush=True)


def move(page, origin, target):
    page.locator('#table [data-square='+origin+']').click()
    page.locator('#table [data-square='+target+']').click()

def enter(page):
    page.locator('[data-mode=review]').filter(visible=True).first.click()
    expect(page.locator('#review-home')).to_be_visible()

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=options.chromium, args=['--no-sandbox','--disable-dev-shm-usage'])
    for width, height in [(1366, 900), (390,844), (320, 640)]:
        page = browser.new_page(viewport={'width':width,'height':height}, is_mobile=width<700, has_touch=width<700)
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1', JSON.stringify({reviewMode:'fast',mode:'fast',motion:false}))")
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(base)
        now=time.perf_counter()
        enter(page)
        expect(page.locator('#library-status')).to_contain_text('completed reviews')
        home=(time.perf_counter()-now)*1000
        page.locator('[data-action=review-new]').click()
        expect(page.locator('[data-import-source]')).to_have_count(3)
        page.locator('[data-import-source=pgn]').click()
        page.locator('#review-import-pgn textarea').fill(pgn)
        page.get_by_role('button',name='Preview PGN').click()
        expect(page.locator('#review-import-preview')).to_contain_text('Ada')
        page.get_by_role('button',name='Start Game Review').click()
        expect(page.locator('.grade-table')).to_be_visible(timeout=30000)
        page.locator('#review-library-back').click()
        expect(page.locator('.library-card-open')).to_have_count(1)
        assert page.locator('.library-board img').count() == 32
        expect(page.locator('.library-board img[style="grid-area: 5 / 5;"]')).to_have_count(1)
        if options.screenshots:
            page.screenshot(path=f'{options.screenshots}/library-{width}.png')

        page.reload()
        enter(page)
        now=time.perf_counter()
        page.locator('.library-card-open').click()
        expect(page.locator('.grade-table')).to_be_visible(timeout=4000)
        restored=(time.perf_counter()-now)*1000
        assert not page.locator('#review-loading').is_visible()
        page.locator('#review-launch-button').click()
        expect(page.locator('#review-selection')).to_contain_text('e4')
        inspect_coach(page, 'review', 1)
        # Rewind to the decision point, then play directly on the board.
        assert page.locator('[data-action=review-retry]').count()==0
        page.locator('#review-transport [data-action=previous]').click()
        original = page.locator('#review-selection').inner_text()
        now=time.perf_counter()
        move(page,'d2','d4')
        expect(page.locator('#review-selection')).to_contain_text('Analysing your move…',timeout=2500)
        if options.screenshots:
            page.screenshot(path=f'{options.screenshots}/variation-{width}.png')
        expect(page.locator('#review-selection .grade-label')).to_be_visible(timeout=20000)
        varied=(time.perf_counter()-now)*1000
        expect(page.locator('#review-selection')).to_contain_text('d4')
        expect(page.locator('#review-selection .grade-reason')).to_be_visible()
        expect(page.locator('#board-opening')).to_contain_text('Queen')
        inspect_coach(page, 'experiment', 1)
        move(page,'d7','d5')
        expect(page.locator('#review-selection .grade-label')).to_be_visible(timeout=20000)
        expect(page.locator('#review-selection')).to_contain_text('d5')
        inspect_coach(page, 'experiment', 2)
        expect(page.locator('.review-history-branch button')).to_have_count(2)
        page.locator('[data-action=review-next]').click()
        assert page.locator('#review-selection').inner_text()==original
        expect(page.locator('#review-trail [data-action=review-next]')).to_have_text('Next')
        now=time.perf_counter()
        page.locator('.review-history-branch button').first.click()
        expect(page.locator('#review-selection .grade-label')).to_be_visible(timeout=3000)
        cached=(time.perf_counter()-now)*1000
        move(page,'g8','f6')
        expect(page.locator('#review-selection')).to_contain_text('Analysing your move…',timeout=2500)
        page.locator('[data-action=review-next]').click()
        assert page.locator('#review-selection').inner_text()==original
        page.locator('[data-action=share]').filter(visible=True).first.click()
        assert page.locator('#share-pgn').input_value()==pgn
        page.keyboard.press('Escape')
        page.route('https://lichess.org/game/export/**', lambda route: route.fulfill(
            status=200, headers={'access-control-allow-origin': '*'}, content_type='application/x-chess-pgn',
            body=pgn.replace('Ada', 'Lichess sample')))
        page.route('https://api.chess.com/pub/player/ada/games/**', lambda route: route.fulfill(
            status=200, headers={'access-control-allow-origin': '*'}, json={'games': [
                {'url':'https://www.chess.com/game/live/88888','rules':'chess','pgn':pgn.replace('Ada', 'Chess.com sample')}]}))
        page.locator('#review-library-back').click()
        page.locator('[data-action=review-new]').click()
        page.locator('[data-import-source=lichess]').click()
        page.locator('#review-import-lichess [name=url]').fill('yyznGmXs')
        page.get_by_role('button', name='Find games').click()
        expect(page.locator('#review-import-preview')).to_contain_text('Lichess sample')
        page.locator('[data-import-source=chesscom]').click()
        page.locator('#review-import-chesscom [name=username]').fill('ada')
        page.locator('#review-import-chesscom [name=month]').fill('2025-03')
        page.locator('#review-import-chesscom [name=url]').fill('https://www.chess.com/game/live/88888')
        page.get_by_role('button', name='Find games').click()
        expect(page.locator('#review-import-preview')).to_contain_text('Chess.com sample')
        page.keyboard.press('Escape')
        page.locator('[data-action=review-new]').click()
        page.locator('[data-import-source=pgn]').click()
        page.locator('#review-import-pgn input[type=file]').set_input_files(
            {'name':'two-games.pgn','mimeType':'application/x-chess-pgn',
             'buffer':(pgn + '\n\n' + pgn.replace('Ada','Second game')).encode()})
        expect(page.locator('#review-import-results button')).to_have_count(2)
        page.get_by_role('button', name='2. Second game vs Turing').click()
        expect(page.locator('#review-import-preview')).to_contain_text('Second game')
        page.keyboard.press('Escape')
        sizes = page.evaluate("""() => new Promise((resolve, reject) => {
          const req = indexedDB.open('bestmove-review', 2);
          req.onerror = () => reject(req.error);
          req.onsuccess = () => {
            const db = req.result;
            const tx = db.transaction(['library-payload','library-index'], 'readwrite');
            const get = tx.objectStore('library-payload').getAll();
            const index = tx.objectStore('library-index');
            const read = index.getAll();
            let sizes;
            tx.onerror = () => reject(tx.error);
            tx.oncomplete = () => { db.close(); resolve(sizes); };
            read.onsuccess = () => {
              const seed = read.result[0];
              const encoder = new TextEncoder();
              sizes = [encoder.encode(JSON.stringify(seed)).length, encoder.encode(JSON.stringify(get.result[0])).length];
              for (let i=0;i<64;i++) index.put({...seed, id:'test/'+i, sourceKey:undefined,
                identity:'test/'+i, white:'Fixture '+i, reviewed:seed.reviewed+i+1});
            };
          };
        })""")
        page.reload()
        now = time.perf_counter()
        enter(page)
        expect(page.locator('.library-card-open')).to_have_count(7)
        recent = (time.perf_counter()-now)*1000
        now = time.perf_counter()
        page.locator('#library-all').click()
        expect(page.locator('.library-card-open')).to_have_count(18)
        many = (time.perf_counter()-now)*1000
        for count in (36, 54, 65):
            page.locator("#library-more").click()
            expect(page.locator(".library-card-open")).to_have_count(count)
        expect(page.locator("#library-more")).to_be_hidden()
        page.locator('#library-filters input[name=query]').fill('Fixture 57')
        expect(page.locator('.library-card-open')).to_have_count(1)
        expect(page.locator('.library-card-open')).to_contain_text('Fixture 57')
        page.locator('.library-menu summary').click()
        page.get_by_role('button', name='Delete', exact=True).click()
        expect(page.locator('#library-delete-dialog')).to_be_visible()
        page.get_by_role('button', name='Delete review', exact=True).click()
        expect(page.locator('#library-status')).to_contain_text('No reviews match')
        print(width, '65_recent_ms', round(recent), '18_cards_ms', round(many), 'index_and_payload_bytes', sizes, flush=True)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert not errors,errors
        print(width, 'empty_ms',round(home), 'restore_ms',round(restored), 'variation_ms',round(varied),'cached_ms',round(cached),flush=True)
        page.close()
    browser.close()
