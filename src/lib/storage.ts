import type { AcademyState } from '../types/academy';

const DB_NAME = 'ie_its_academy_db';
const DB_VERSION = 1;
const STORE_NAME = 'academy_state';
const STATE_KEY = 'current_state_v1';
const LS_FALLBACK_KEY = 'ie_its_academy_state_v1';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open IndexedDB'));
  });
}

export async function saveAcademyState(state: AcademyState): Promise<void> {
  // Always keep a lightweight copy in localStorage as fast fallback/sync check
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors if state grows large; IndexedDB holds full data
  }

  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(state, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch {
    // Fallback already written to localStorage
  }
}

export async function loadAcademyState(): Promise<AcademyState | null> {
  try {
    const db = await openDB();
    const data = await new Promise<AcademyState | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => resolve(req.result as AcademyState | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (data && data.profile && data.mastery) {
      return data;
    }
  } catch {
    // Try localStorage fallback
  }

  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AcademyState;
      if (parsed && parsed.profile && parsed.mastery) return parsed;
    }
  } catch {
    // Ignore parse errors
  }

  return null;
}

export async function clearAcademyState(): Promise<void> {
  try {
    localStorage.removeItem(LS_FALLBACK_KEY);
  } catch {
    // ignore
  }
  try {
    const db = await openDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(STATE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch {
    // ignore
  }
}
