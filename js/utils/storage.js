// Preferences are optional: the site still works when storage is blocked.
export function readPreference(key, fallback) {
  try { return localStorage.getItem(`portfolio-${key}`) || fallback; } catch { return fallback; }
}
export function savePreference(key, value) {
  try { localStorage.setItem(`portfolio-${key}`, value); } catch { /* Ignore unavailable storage. */ }
}
