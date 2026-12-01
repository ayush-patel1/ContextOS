import type { ContextPackage } from "../shared/types";
export interface SavedHandoff { id: string; package: ContextPackage; savedAt: string; }
const DB = "contextos-local";
const STORE = "handoffs";
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function saveHandoff(packageData: ContextPackage): Promise<SavedHandoff> {
  const db = await openDB();
  const item = { id: crypto.randomUUID(), package: packageData, savedAt: new Date().toISOString() };
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).add(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  return item;
}
export async function listHandoffs(): Promise<SavedHandoff[]> {
  const db = await openDB();
  const rows = await new Promise<SavedHandoff[]>((resolve, reject) => {
    const req = db.transaction(STORE, "readonly").objectStore(STORE).getAll();
    req.onsuccess = () => resolve((req.result as SavedHandoff[]).sort((a,b) => b.savedAt.localeCompare(a.savedAt)));
    req.onerror = () => reject(req.error);
  });
  db.close();
  return rows;
}