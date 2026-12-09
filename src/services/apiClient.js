// Simulated API client with realistic async latency and localStorage persistence.
// TODO(backend): Replace simulateRequest and localStorage helpers with authenticated HTTP fetch/Axios calls to the WaterLink REST/GraphQL API.

const STORAGE_PREFIX = 'waterlink_v1_';

export function loadStore(key, fallback) {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (!raw) return structuredClone(fallback);
    return JSON.parse(raw);
  } catch {
    return structuredClone(fallback);
  }
}

export function saveStore(key, value) {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function simulateRequest(producer, delayMs = 220) {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      try {
        const result = typeof producer === 'function' ? producer() : producer;
        resolve(result);
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Simulated service error'));
      }
    }, delayMs);
  });
}
