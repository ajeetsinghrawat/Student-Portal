import { openDB } from 'idb';

export const getDB = async () => openDB('visions-db', 1, {
  upgrade(db) {
    db.createObjectStore('feedback', { keyPath: 'id', autoIncrement: true });
    db.createObjectStore('marks', { keyPath: 'id', autoIncrement: true });
  },
});

export const saveOfflineData = async (store, data) => {
  const db = await getDB();
  await db.add(store, data);
};

export const getAllOfflineData = async (store) => {
  const db = await getDB();
  return await db.getAll(store);
};

export const clearOfflineData = async (store) => {
  const db = await getDB();
  const tx = db.transaction(store, 'readwrite');
  await tx.objectStore(store).clear();
  await tx.done;
};
