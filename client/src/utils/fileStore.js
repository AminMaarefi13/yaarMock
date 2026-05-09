// Lightweight IndexedDB + File System Access helper for storing files locally
// Exports: saveFile, getFile, hasFile, deleteFile, listFiles, pickDownloadDirectory, getDownloadDir, writeFileToDir

const DB_NAME = "chatapp-files";
const DB_VERSION = 1;
const FILE_STORE = "files";
const SETTINGS_STORE = "settings";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(FILE_STORE)) {
        db.createObjectStore(FILE_STORE, { keyPath: "storedName" });
      }
      if (!db.objectStoreNames.contains(SETTINGS_STORE)) {
        db.createObjectStore(SETTINGS_STORE, { keyPath: "key" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveFile(storedName, blob, meta = {}) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(FILE_STORE, "readwrite");
    const store = tx.objectStore(FILE_STORE);
    const record = {
      storedName,
      blob,
      originalName: meta.originalName || meta.name || storedName,
      mimeType: meta.mimeType || (blob && blob.type) || "",
      size: blob ? blob.size || 0 : meta.size || 0,
      storedAt: Date.now(),
    };
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(req.error);
  });
}

async function getFile(storedName) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(FILE_STORE, "readonly");
    const store = tx.objectStore(FILE_STORE);
    const req = store.get(storedName);
    req.onsuccess = () => {
      const rec = req.result;
      resolve(rec ? rec.blob : null);
    };
    req.onerror = () => reject(req.error);
  });
}

async function hasFile(storedName) {
  const blob = await getFile(storedName);
  return !!blob;
}

async function deleteFile(storedName) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(FILE_STORE, "readwrite");
    const store = tx.objectStore(FILE_STORE);
    const req = store.delete(storedName);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function listFiles() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(FILE_STORE, "readonly");
    const store = tx.objectStore(FILE_STORE);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

// File System Access: store a directory handle in settings (if supported)
async function pickDownloadDirectory() {
  if (!("showDirectoryPicker" in window)) {
    throw new Error("File System Access API not supported");
  }
  const dirHandle = await window.showDirectoryPicker();
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SETTINGS_STORE, "readwrite");
    const store = tx.objectStore(SETTINGS_STORE);
    const req = store.put({ key: "downloadDir", handle: dirHandle });
    req.onsuccess = () => resolve(dirHandle);
    req.onerror = () => reject(req.error);
  });
}

async function getDownloadDir() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SETTINGS_STORE, "readonly");
    const store = tx.objectStore(SETTINGS_STORE);
    const req = store.get("downloadDir");
    req.onsuccess = () => resolve(req.result ? req.result.handle : null);
    req.onerror = () => reject(req.error);
  });
}

async function writeFileToDir(storedName, filename, blob) {
  const dir = await getDownloadDir();
  if (!dir) throw new Error("No download directory selected");
  const fileHandle = await dir.getFileHandle(filename, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(blob);
  await writable.close();
  return fileHandle;
}

export {
  saveFile,
  getFile,
  hasFile,
  deleteFile,
  listFiles,
  pickDownloadDirectory,
  getDownloadDir,
  writeFileToDir,
};
