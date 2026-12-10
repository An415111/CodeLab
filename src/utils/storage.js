// LocalStorage helper utilities with safe JSON serialization

const STORAGE_KEYS = {
  PROGRESS: 'codelab_progress_v1',
  SETTINGS: 'codelab_settings_v1',
  THEME: 'codelab_theme_v1',
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export { STORAGE_KEYS };
