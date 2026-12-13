"""Use real local analysis, keyboard and IndexedDB. Run on both build targets."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:8852/")
parser.add_argument("--chromium")
parser.add_argument("--inspect", action="store_true")
target = parser.add_mutually_exclusive_group()
target.add_argument('--candidate', action='store_true')
target.add_argument('--approved', action='store_true')
options = parser.parse_args()
pgn = (Path(__file__).resolve().parents[1] / 'tests/fixtures/intelligence/nd3.pgn').read_text()
voices = ['enthusiastic', 'analytical', 'uninterested', 'uninterested-but-interested']

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=options.chromium, args=['--no-sandbox', '--disable-dev-shm-usage'])
    for width, height in [(1366, 900), (390, 844), (320, 640)]:
        touch = width < 700
        page = browser.new_page(viewport={'width': width, 'height': height}, is_mobile=touch, has_touch=touch, reduced_motion='reduce' if width==320 else 'no-preference')
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1',JSON.stringify({reviewMode:'fast',mode:'fast',motion:true,coachPersonality:'analytical'}))")
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(options.url + ('?coach-debug=1' if options.inspect else ''), wait_until='domcontentloaded')
        page.locator('[data-mode=review]').filter(visible=True).first.click()
        page.locator('[data-action=review-new]').click()
        page.locator('[data-import-source=pgn]').click()
        page.locator('#review-import-pgn textarea').fill(pgn)
        page.get_by_role('button', name='Preview PGN').click()
        page.get_by_role('button', name='Start Game Review').click()
        expect(page.locator('.grade-table')).to_be_visible(timeout=60000)
        page.locator('[data-action=review-start]').filter(visible=True).first.click()
        coach = page.locator('#review-selection .grade-reason')
        line = page.locator('[data-action=review-line]')
        explain = page.locator('[data-action=review-explain]')
        primary = page.locator('[data-action=review-next]')
        new = page.locator('#review-library-back')
        expect(new).to_have_text('New Review')
        expect(page.locator('#review-trail button')).to_have_text(['Show line', 'Explain', 'Next'])
        expect(page.locator('[data-action=review-retry], [data-action=review-best], #review-preview')).to_have_count(0)
        first = coach.inner_text()
        explain.focus()
        page.keyboard.press('Enter')
        expect(primary).to_have_text('Return')
        page.keyboard.press('Escape')
        expect(coach).to_have_text(first)
        page.locator('[data-ply="22"]').filter(visible=True).first.click()
        expect(coach).to_contain_text('Bxg1')
        anchor = coach.inner_text()
        grade = page.locator('#review-selection .grade-label').inner_text()
        for a,b in [(line,line),(explain,explain),(line,explain),(explain,line)]:
            a.click()
            expect(primary).to_have_text('Return')
            expect(a).to_have_attribute('aria-pressed','true')
            b.click()
            if a != b:
                expect(b).to_have_attribute('aria-pressed','true')
                primary.click()
            expect(primary).to_have_text('Next')
            expect(coach).to_have_text(anchor)
        line.click()
        page.wait_for_timeout(2800)
        expect(primary).to_have_text('Return')
        line.click()
        expect(coach).to_have_text(anchor)
        explain.click()
        for voice in voices:
            page.evaluate("""voice => {
                const field = document.querySelector('[data-setting=coachPersonality]');
                field.value = voice;
                field.dispatchEvent(new Event('change', {bubbles:true}));
            }""",voice)
            expect(coach).to_have_attribute('data-coach-personality',voice)
            for word in ['check','c5','g1','Bxd3','Bxg1']:
                expect(coach).to_contain_text(word)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if options.inspect:
            page.locator("#review-selection .coach-inspector summary").click()
            expect(page.locator("#review-selection .coach-inspector pre")).to_contain_text("demonstration")
            trace = json.loads(page.locator('#review-selection .coach-inspector pre').text_content())
            assert trace['context']=='explain' and trace['demonstration']['source']=='recorded',trace
            assert bool(trace.get('catalogue')) == (options.candidate or options.approved)
            if options.candidate or options.approved:
                assert trace['catalogue']['mode'] == ('approved' if options.approved else 'test-only')
                assert trace['demonstration']['arrows']==['c5g1']
                assert [c['slot'] for c in trace['chosen']]==['primary','secondary','continuation'],trace
        primary.click()
        expect(page.locator('#review-selection .grade-label')).to_have_text(grade)
        explain.click()
        page.wait_for_timeout(2650)
        expect(primary).to_have_text('Return')
        expect(coach).to_contain_text('Bxg1')
        page.keyboard.press('End')
        expect(primary).to_have_text('Finish')
        final = coach.inner_text()
        explain.click()
        primary.click()
        expect(primary).to_have_text('Finish')
        expect(coach).to_have_text(final)
        page.locator('[data-ply="22"]').filter(visible=True).first.click()
        anchor=coach.inner_text()
        line.click()
        page.locator('[data-ply="23"]').filter(visible=True).first.click()
        expect(primary).to_have_text('Next')
        page.keyboard.press('ArrowLeft')
        expect(coach).to_have_text(anchor)
        explain.click()
        dialogs=[]
        def cancel(dialog):
            dialogs.append(dialog.message)
            dialog.dismiss()
        page.on('dialog',cancel)
        page.evaluate("""() => {
          window.savedTransaction=IDBDatabase.prototype.transaction;
          IDBDatabase.prototype.transaction=function(...args) {
            if(args[1]==='readwrite') throw new DOMException('Test quota','QuotaExceededError');
            return savedTransaction.apply(this,args)
          }
        }""")
        new.click()
        page.wait_for_timeout(350)
        assert dialogs and 'Could not save' in dialogs[0],dialogs
        expect(primary).to_have_text('Return')
        page.evaluate('IDBDatabase.prototype.transaction=window.savedTransaction;void 0')
        for _ in range(2):
            new.click()
            expect(page.locator('#review-home')).to_be_visible()
            expect(page.locator('.library-card-open')).to_have_count(1)
            page.locator('.library-card-open').click()
            expect(primary).to_have_text('Next')
            expect(coach).to_have_text(anchor)
        assert len(dialogs)==1 and not errors, (dialogs,errors)
        print(width,'switch, return, restore, save failure, retry and deduplication passed')
        page.close()
    browser.close()
