const KEY = 'library_session';

export function getSession() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setSession(session) {
  localStorage.setItem(KEY, JSON.stringify(session));
  window.dispatchEvent(new Event('session:updated'));
}

export function clearSession() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event('session:updated'));
}
