import { gameSummary, listSavedReviews } from './review-library.js';
import { loadLocalIdentity, localIdentity, publicProfileGames, resolvePublicProfile, saveLocalIdentity } from './public-profile.js';

const node = (tag, text) => Object.assign(document.createElement(tag), { textContent: text ?? '' });
const button = (label, action) => {
  const control = node('button', label);
  control.type = 'button';
  control.className = 'button';
  control.addEventListener('click', action);
  return control;
};

export function mountProfileHome(panel, name, { openGame, openSaved }) {
  // Reading localStorage itself can throw in a restricted context.
  let storage;
  try { storage = window.localStorage; } catch {}
  let identity = loadLocalIdentity(storage);
  let request;
  let active = false;
  let seen;
  let homeVisit;
  const greeting = panel.querySelector('h2');
  const account = panel.querySelector('form');
  const status = panel.querySelector('[role=status]');
  const profile = panel.querySelector('#profile-result');
  const saved = panel.querySelector('#home-saved-reviews');
  const gameList = panel.querySelector('#profile-recent-games');
  // A 429 must not immediately cascade into a second endpoint request.
  const blocked = new Map();
  const controls = account.elements;

  function label() {
    name.textContent = identity.displayName || 'Profile';
    greeting.textContent = identity.displayName ? 'Welcome, ' + identity.displayName : 'Welcome to BestMove';
  }

  function store(next) {
    try { identity = saveLocalIdentity(storage, next); }
    catch { identity = next; status.textContent = 'Storage is unavailable. Your preference is active for this session.'; }
    label();
  }

  function clearResult() {
    seen = null;
    profile.replaceChildren();
    gameList.replaceChildren();
  }

  function clearFollow() {
    request?.abort();
    clearResult();
    status.textContent = 'Public profile disconnected.';
    try { store(localIdentity(controls.displayName.value)); }
    catch (error) { status.textContent = error.message; }
    controls.username.value = '';
  }

  function showPublic(data, signal) {
    const link = node('a', data.label + ' · ' + data.platform);
    link.href = data.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    profile.append(link);
    if (data.avatar) {
      const avatar = node('img');
      avatar.alt = '';
      avatar.src = data.avatar;
      avatar.referrerPolicy = 'no-referrer';
      avatar.width = 48;
      avatar.height = 48;
      avatar.onerror = () => avatar.remove();
      profile.prepend(avatar);
    }
    profile.append(node('p', data.ratings.length ? data.ratings.map(({ format, rating }) =>
      format[0].toUpperCase() + format.slice(1) + ' ' + rating).join(' · ') :
      data.ratingsAvailable ? 'No supported ratings available.' : 'Ratings could not be retrieved.'));
    profile.append(button('Follow public profile', () => {
      if (!active || signal.aborted || seen !== data) return;
      try {
        status.textContent = 'Following ' + data.label + ' on ' + data.platform + '.';
        store(localIdentity(controls.displayName.value, data));
      } catch (error) { status.textContent = error.message; }
    }));
  }

  async function lookup(key) {
    if (blocked.get(key.provider) > Date.now()) {
      if (seen?.provider !== key.provider || seen?.username !== key.username.toLowerCase()) {
        request?.abort();
        clearResult();
      }
      status.textContent = 'This platform is rate limiting requests. Try again later.';
      return;
    }
    request?.abort();
    clearResult();
    const controller = new AbortController();
    request = controller;
    const { signal } = controller;
    status.textContent = 'Loading public profile…';
    try {
      const data = await resolvePublicProfile(key, signal);
      if (!active || signal.aborted) return;
      seen = data;
      showPublic(data, signal);
      if (data.retryAt) {
        blocked.set(key.provider, data.retryAt);
        status.textContent = 'Ratings and recent games are paused because this platform is rate limiting requests.';
        return;
      }
      status.textContent = 'Loading recent completed games…';
      const games = await publicProfileGames(data, signal);
      if (!active || signal.aborted) return;
      status.textContent = games.length ? 'Public data from ' + data.platform + '.' : 'No recently accessible completed games.';
      for (const review of games) {
        const summary = gameSummary(review.game, review.source);
        const row = node('li', [summary.white + ' vs ' + summary.black, summary.result,
          summary.timeControl, summary.opening].filter(Boolean).join(' · '));
        row.append(button('Game Review', () => openGame(review, signal)),
          button('Analyse', () => openGame(review, signal, 'position')));
        gameList.append(row);
      }
    } catch (error) {
      if (!active || signal.aborted) return;
      if (error.rateLimited || /rate limit/i.test(error.message)) blocked.set(key.provider, error.retryAt ?? Date.now() + 60000);
      status.textContent = (seen ? 'Recent games are unavailable. ' : '') + error.message;
    }
  }

  account.addEventListener('submit', event => {
    event.preventDefault();
    void lookup({ provider: controls.provider.value, username: controls.username.value.trim() });
  });
  for (const field of [controls.provider, controls.username]) field.addEventListener('input', () => {
    request?.abort();
    clearResult();
    status.textContent = '';
  });
  panel.querySelector('#save-local-name').addEventListener('click', () => {
    try { status.textContent = 'Display name saved.'; store(localIdentity(controls.displayName.value, identity.following)); }
    catch (error) { status.textContent = error.message; }
  });
  panel.querySelector('#unlink-profile').addEventListener('click', clearFollow);
  controls.displayName.value = identity.displayName;
  if (identity.following) {
    controls.provider.value = identity.following.provider;
    controls.username.value = identity.following.username;
  }
  label();

  return {
    enter(focus = false) {
      active = true;
      homeVisit?.abort();
      const controller = new AbortController();
      homeVisit = controller;
      if (focus) controls.displayName.focus();
      saved.replaceChildren();
      listSavedReviews({ limit: 5 }).then(({ rows }) => {
        if (!active || controller.signal.aborted) return;
        for (const card of rows) saved.append(button(card.white + ' vs ' + card.black,
          () => openSaved(card.id, controller.signal)));
      }).catch(() => {});
      if (identity.following) void lookup(identity.following);
    },
    leave() {
      active = false;
      request?.abort();
      homeVisit?.abort();
      clearResult();
      status.textContent = '';
    },
  };
}
