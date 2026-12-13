"""Exercise the development-only dashboard without contacting public providers."""
import argparse
import json
from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:8863/")
parser.add_argument("--chromium")
args = parser.parse_args()

PGN = '[White "Example"]\n[Black "Opponent"]\n[Result "1-0"]\n[Site "https://lichess.org/abcd1234"]\n\n1. e4 e5 1-0'


def mock(route):
    url = route.request.url
    headers = {"access-control-allow-origin": "*"}
    if "/api/games/user/" in url:
        route.fulfill(body=PGN, headers=headers, content_type="application/x-chess-pgn")
        return
    if url.endswith("/stats"):
        data = {"chess_blitz": {"last": {"rating": 1300}}}
    elif url.endswith("/games/archives"):
        data = {"archives": ["https://api.chess.com/pub/player/example/games/2026/12"]}
    elif url.endswith("/games/2026/12"):
        data = {"games": [{"pgn": PGN.replace("https://lichess.org/abcd1234", "https://www.chess.com/game/live/123"),
                           "rules": "chess", "url": "https://www.chess.com/game/live/123", "end_time": 1797000000}]}
    else:
        data = {"username": "Example", "perfs": {"rapid": {"rating": 1600}}}
    route.fulfill(body=json.dumps(data), headers=headers, content_type="application/json")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium, args=["--no-sandbox"])
    for width in (1366, 390, 320):
        page = browser.new_page(viewport={"width": width, "height": 844}, reduced_motion="reduce",
                                has_touch=width < 600, is_mobile=width < 600)
        page.add_init_script("""localStorage.setItem('bestmove-chess.preferences.v1',
            JSON.stringify({reviewMode:'fast', mode:'fast', motion:false}))""")
        page.route("https://api.chess.com/pub/player/**", mock)
        page.route("https://lichess.org/api/**", mock)
        page.goto(args.url + "?profile-preview=1")
        at = page.locator
        at("#profile-shortcut").click()
        expect(at("#bestmove-home h2")).to_have_text("Welcome to BestMove")
        at('#profile-form [name="displayName"]').fill("Local Player")
        at("#save-local-name").click()
        expect(at("#bestmove-home h2")).to_have_text("Welcome, Local Player")
        at('#profile-form [name="username"]').fill("Example")
        page.get_by_role("button", name="Find public profile").click()
        expect(at("#profile-result")).to_contain_text("Blitz 1300")
        expect(at("#profile-recent-games")).to_contain_text("Example vs Opponent")
        at('#profile-form select[name="provider"]').select_option("lichess")
        page.get_by_role("button", name="Find public profile").click()
        expect(at("#profile-result")).to_contain_text("Rapid 1600")
        page.get_by_role("button", name="Follow public profile").click()
        saved = page.evaluate("JSON.parse(localStorage.getItem('bestmove-chess.profile.v1'))")
        assert saved == {"version": 1, "displayName": "Local Player",
                         "following": {"provider": "lichess", "username": "example"}}
        at("#profile-recent-games").get_by_role("button", name="Game Review").click()
        expect(at(".grade-table")).to_be_visible(timeout=60000)
        at("#home-tab").click()
        expect(at("#bestmove-home")).to_be_visible()
        expect(at("#game-review")).to_be_hidden()
        at("#profile-recent-games").get_by_role("button", name="Analyse").click()
        expect(at("#analysis-workspace")).to_be_visible()
        expect(at("#bestmove-home")).to_be_hidden()
        page.reload()
        at("#profile-shortcut").click()
        expect(at("#bestmove-home h2")).to_have_text("Welcome, Local Player")
        # A profile can be valid even when the ratings endpoint is throttled.
        throttled = []
        def rate_limit(route):
            throttled.append(route.request.url)
            if route.request.url.endswith("/stats"):
                route.fulfill(status=429, headers={"access-control-allow-origin": "*",
                              "access-control-expose-headers": "Retry-After", "Retry-After": "120"})
            else:
                mock(route)
        page.route("https://api.chess.com/pub/player/**", rate_limit)
        at('#profile-form select[name="provider"]').select_option("chesscom")
        page.get_by_role("button", name="Find public profile").click()
        expect(at("#profile-result")).to_contain_text("Example · Chess.com")
        expect(at("#profile-result")).to_contain_text("Ratings could not be retrieved")
        expect(at("#profile-result").get_by_role("button", name="Follow public profile")).to_be_visible()
        expect(at("#profile-recent-games li")).to_have_count(0)
        page.get_by_role("button", name="Find public profile").click()
        expect(at("#profile-status")).to_contain_text("rate limiting")
        expect(at("#profile-result")).to_contain_text("Example · Chess.com")
        assert len(throttled) == 2, throttled
        page.route("https://lichess.org/api/user/**", lambda route: route.abort("failed"))
        at('#profile-form select[name="provider"]').select_option("lichess")
        page.get_by_role("button", name="Find public profile").click()
        expect(at("#profile-status")).to_contain_text("Couldn’t reach Lichess")
        expect(at("#profile-recent-games li")).to_have_count(0)
        expect(at("#bestmove-home h2")).to_have_text("Welcome, Local Player")
        print(f"{width}px provider fallback and guest, mocked profiles, review import, Analyse and persisted identity passed", flush=True)
        page.close()
    browser.close()
