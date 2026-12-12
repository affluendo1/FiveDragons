const supported = () => typeof indexedDB !== 'undefined';
let database;

export function openReviews() {
  if (!supported()) return Promise.resolve(null);
  database ??= new Promise(resolve => {
    const request = indexedDB.open('bestmove-review', 2);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('games')) db.createObjectStore('games').createIndex('saved', 'saved');
      const index = db.createObjectStore('library-index', { keyPath: 'id' });
      index.createIndex('sourceKey', 'sourceKey', { unique: true });
      index.createIndex('identity', 'identity');
      for (const field of ['reviewed', 'opened', 'date']) index.createIndex(field, field);
      db.createObjectStore('library-payload');
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); database = undefined; };
      resolve(db);
    };
    request.onerror = request.onblocked = () => resolve(null);
  });
  return database;
}

export async function readReview(key) {
  try {
    const db = await openReviews();
    if (!db) return null;
    return await new Promise(resolve => {
      const operation = db.transaction('games').objectStore('games').get(key);
      operation.onsuccess = () => resolve(operation.result ?? null);
      operation.onerror = () => resolve(null);
    });
  } catch { return null; }
}

export async function saveReview(key, record) {
  try {
    const db = await openReviews();
    if (!db) return;
    const store = db.transaction('games', 'readwrite').objectStore('games');
    store.put({ ...record, saved: Date.now() }, key);
    const cursor = store.index('saved').openCursor(null, 'prev');
    let kept = 0;
    cursor.onsuccess = () => {
      const entry = cursor.result;
      if (!entry) return;
      if (++kept > 8) entry.delete();
      entry.continue();
    };
  } catch {
    // Review data is also available in memory if persistent storage is unavailable.
  }
}
