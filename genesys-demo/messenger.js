const openButton = document.querySelector('#open-messenger');
const status = document.querySelector('#messenger-status');

const readyTimeout = window.setTimeout(() => {
  status.textContent = 'Chat is unavailable right now. Reload the page to try again.';
}, 12000);

Genesys('subscribe', 'Messenger.ready', () => {
  window.clearTimeout(readyTimeout);
  status.textContent = '';
  openButton.disabled = false;
});

openButton.addEventListener('click', () => {
  status.textContent = '';
  Genesys('command', 'Messenger.open', {}, null, () => {
    status.textContent = 'Chat could not open. Try again in a moment.';
  });
});
