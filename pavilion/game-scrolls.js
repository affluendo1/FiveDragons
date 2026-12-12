export function archivePath(username, month) {
  if (!/^[a-z0-9_-]{1,32}$/i.test(username)) throw new Error('Enter a valid Chess.com username.');
  const profile = 'https://api.chess.com/pub/player/' + username.toLowerCase() + '/games';
  if (!month) return profile + '/archives';
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('Choose a valid month.');
  return profile + '/' + month.replace('-', '/');
}
