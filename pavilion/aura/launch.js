import './launch.css';

const dialog = document.querySelector('#aura-dialog');
const host = dialog.querySelector('#aura-host');
let studio, loading;

async function openReplay(pgn, library=false) {
  if (!dialog.open) dialog.showModal();
  try {
    loading ??= import('./studio.js');
    const { mount } = await loading;
    if (!dialog.open) return;
    studio ??= mount(host);
    studio.open(pgn, library);
  } catch (error) {
    loading = null;
    host.textContent = 'Replay could not load. Refresh and try again. ' + error.message;
    dialog.querySelector('#aura-dismiss').hidden = false;
  }
}
dialog.addEventListener('cancel', event => {
  if (studio?.back()) event.preventDefault();
});
dialog.addEventListener('close', () => {
  studio?.leave();
  if (location.hash === '#aura') history.replaceState(null,'',location.pathname+location.search);
});
dialog.querySelector('#aura-dismiss').onclick = () => dialog.close();

for (const button of document.querySelectorAll('[data-replay]')) {
  button.addEventListener('click', () => {
    let pgn;
    if (button.dataset.replay === 'game') {
      // BestMove's Share command returns the complete recorded River, even
      // when a variation is on screen. Leave the underlying workspace intact.
      const share = document.querySelector('#share-dialog');
      const showing = share.open;
      if (!showing) document.querySelector('.workspace-share').click();
      pgn = document.querySelector('#share-pgn').value;
      if (!showing && share.open) share.close();
    }
    openReplay(pgn, button.dataset.replay === 'library');
  });
}
function followLink() {
  if (location.hash === '#aura' && !dialog.open) openReplay();
}
window.addEventListener('hashchange', followLink);
followLink();
