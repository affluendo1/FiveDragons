"""Run against the restricted rehearsal. Providers use the real import form."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import argparse,time,json

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:8863/')
parser.add_argument('--chromium')
parser.add_argument('--live',action='store_true')
args=parser.parse_args()
def change(target,value):
    page.locator(target).evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}))}",value)

def select(ply):
    page.locator(f'[data-ply="{ply}"]').filter(visible=True).first.click()
def move(origin,target):
    for square in [origin,target]:
        page.locator(f'#table [data-square={square}]').click()
    expect(page.locator('#review-selection .grade-label')).to_be_visible(timeout=30000)

def home():
    page.goto(args.url,wait_until='domcontentloaded')
    page.locator('[data-mode=review]').filter(visible=True).first.click()
    expect(page.locator('#review-home')).to_be_visible()

def saved(action):
    return page.evaluate("""action=>new Promise((resolve,reject)=>{
      const request=indexedDB.open('bestmove-review');
      request.onsuccess=()=>{
        const tx=request.result.transaction(['library-payload','library-index'],'readwrite');
        const store=tx.objectStore('library-payload'),c=store.openCursor();
        let result;
        c.onsuccess=()=>{
          const row=c.result;if(!row)return;
          const value=row.value;
          if(!value.pgn.includes('zZoink1738')){row.continue();return}
          if(action==='old'){
            value.snapshot.versions.classification='4.1-variation-evidence';
            value.snapshot.entries[19].label='Good';
            row.update(value);
          }
          result=[row.key,value.pgn,value.snapshot.versions.classification,value.snapshot.entries[19].label];
        };
        tx.oncomplete=()=>resolve(result);tx.onerror=reject;
      }
    })""",action)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1366,'height':900},reduced_motion='reduce')
    page.add_init_script("localStorage.setItem('bestmove-chess.preferences.v1',JSON.stringify({reviewMode:'fast',mode:'fast',motion:false,coachPersonality:'analytical'}))")
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    home()
    for theme in ['light','dark']:
        change('[data-setting=theme]',theme)
        expect(page.locator('html')).to_have_attribute('data-theme',theme)
        for palette in ['tide','moss','sand','slate','royal','coral','custom']:
            change('[data-setting=palette]',palette)
            expect(page.locator('html')).to_have_attribute('data-palette',palette)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    print('themes and palettes passed',flush=True)
    if args.live:
        for provider,user in [('chesscom','GM_Affluendo'),('lichess','DrNykterstein')]:
            home()
            page.locator('[data-action=review-new]').click()
            page.locator('[data-import-source='+provider+']').click()
            page.locator('#review-import-'+provider+' [name=username]').fill(user)
            page.get_by_role('button',name='Find games').click()
            try:
                page.wait_for_selector('#review-import-results button,#review-import-preview button',timeout=15000)
                print(provider,'live choices',page.locator('#review-import-results button').count(),flush=True)
            except Exception:
                print(provider,'unverified',page.locator('#review-import-status').inner_text(),flush=True)
            page.keyboard.press('Escape')
    for name,plies in [('qe6',[18,19,20,21]),('complete',[22,23,24,30,31,33,39,40,41,44,65,74])]:
        home()
        page.locator('[data-action=review-new]').click()
        page.locator('[data-import-source=pgn]').click()
        pgn=Path('tests/fixtures/phase62/'+name+'.pgn').read_text()
        if name=='qe6':
            page.locator('#review-import-pgn').evaluate('''(form,pgn)=>{
              const dataTransfer=new DataTransfer();
              dataTransfer.items.add(new File([pgn],'game.pgn',{type:'application/x-chess-pgn'}));
              form.dispatchEvent(new DragEvent('drop',{dataTransfer,bubbles:true,cancelable:true}));
            }''',pgn)
        else:
            page.locator('#review-import-pgn textarea').fill(pgn)
            page.get_by_role('button',name='Preview PGN').click()
        page.get_by_role('button',name='Start Game Review').click()
        expect(page.locator('.grade-table')).to_be_visible(timeout=120000)
        print(name,page.locator('#review-coach-summary').inner_text(),flush=True)
        page.locator('[data-action=review-start]').filter(visible=True).first.click()
        coach=page.locator('#review-selection .grade-reason')
        grade=page.locator('#review-selection .grade-label')
        explain=page.locator('[data-action=review-explain]')
        primary=page.locator('[data-action=review-next]')
        if name=='qe6':
            page.locator('#review-tab-graph').click()
            chart=page.locator('#review-chart svg')
            expect(chart.locator('[data-quality=catastrophe]')).to_have_count(2)
            point=chart.locator('[data-quality=miss]').first
            expect(point).to_have_count(1)
            chart.scroll_into_view_if_needed()
            box=chart.bounding_box()
            chart.click(position={'x':box['width']*float(point.get_attribute('cx'))/600,'y':box['height']/2})
            page.locator('#review-tab-move').click()
            expect(grade).to_have_text('Miss')
            print('drop and graph seek passed',flush=True)
        for ply in plies:
            select(ply)
            text=coach.inner_text()
            print(name,ply,grade.inner_text(),text,flush=True)
            if name=='qe6':
                expect(grade).to_have_text(['Catastrophe','Miss','Catastrophe','Best'][ply-18])
            explain.click()
            expect(primary).to_have_text('Return')
            primary.click()
            expect(coach).to_have_text(text)
        anchor=plies[0]
        for voice in ['enthusiastic','uninterested','uninterested-but-interested','analytical']:
            change('[data-setting=coachPersonality]',voice)
            for side in ['b','w','both']:
                select(anchor)
                change('#review-side',side)
                first=coach.inner_text()
                explain.click()
                expect(coach).to_contain_text('Qd8#' if name=='qe6' else 'Bxg1')
                primary.click()
                expect(coach).to_have_text(first)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        flip=page.locator('[data-action=flip]').filter(visible=True).first
        key=page.locator('#table [data-square]').first
        initial=key.get_attribute('data-square')
        flip.click()
        assert key.get_attribute('data-square')!=initial
        flip.click()
        if name=='qe6':
            select(18)
            original=coach.inner_text()
            for square in ['c6','d8']:
                move('b5' if square=='c6' else 'd1',square)
                print('trial',square,grade.inner_text(),coach.inner_text(),flush=True)
                primary.click()
                expect(coach).to_have_text(original)
            page.locator('#review-library-back').click()
            expect(page.locator('.library-card-open')).to_have_count(1)
            old=saved('old')
            tick=time.perf_counter()
            page.locator('.library-card-open').click()
            expect(page.locator('.grade-table')).to_be_visible(timeout=60000)
            page.locator('#review-library-back').click()
            expect(page.locator('.library-card-open')).to_have_count(1)
            updated=saved('read')
            assert old[:2]==updated[:2] and updated[2:] == ['5.0-decision-proof','Catastrophe'],updated[2:]
            print('prior snapshot migrated, same id + PGN, round trip ms',round((time.perf_counter()-tick)*1000),flush=True)
    assert not errors,errors
    browser.close()
