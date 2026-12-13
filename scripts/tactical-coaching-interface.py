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
        page = browser.new_page(viewport={'width': width, 'height': height}, is_mobile=touch, has_touch=touch)
        page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1',JSON.stringify({reviewMode:'fast',mode:'fast',tactics:true}))")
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
        examples = {}
        for voice in voices:
            page.locator('[data-ply="22"]').filter(visible=True).first.click()
            page.evaluate("""voice => {
                const field = document.querySelector('[data-setting=coachPersonality]');
                field.value = voice;
                field.dispatchEvent(new Event('change', {bubbles:true}));
            }""", voice)
            expect(coach).to_have_attribute('data-coach-personality', voice)
            for word in ['Nd3+', 'g1', 'Bxd3', 'Bxg1']:
                expect(coach).to_contain_text(word)
            examples[voice] = coach.inner_text()
            if options.inspect:
                inspector = page.locator('#review-selection .coach-inspector')
                inspector.locator('summary').click()
                expect(inspector.locator('pre')).to_contain_text('discovered-recovery')
                trace = json.loads(inspector.locator('pre').inner_text())
                assert trace['voice'] == voice and trace['actor'] == 'b'
                if options.candidate or options.approved:
                    assert trace['catalogue']['mode'] == ('approved' if options.approved else 'test-only')
                    assert trace['catalogue']['source'].startswith('0c921c279fac')
                    assert [v['claims'] for v in trace['chosen']] == [['ray'],['acceptance','recovery']]
                    assert all(v['id'].startswith('v5.') for v in trace['chosen'])
                    print(width, voice, [v['id'] for v in trace['chosen']], flush=True)
                else:
                    assert 'catalogue' not in trace
                ray = next(c for c in trace['claims'] if c['route'] == 'tactical.discovered-attack')
                assert ray['fields'] == {'attacker': 'the bishop on c5', 'targets': 'the knight on g1'}
                inspector.locator('summary').click()
            page.locator('[data-ply="24"]').filter(visible=True).first.click()
            expect(coach).to_contain_text('offered with 11… Nd3+')
        assert len(set(examples.values())) >= 3
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errors, errors
        print(width, json.dumps(examples, ensure_ascii=False), flush=True)
        page.close()
    browser.close()
