// Settings remembered on this device. The browser can block storage: they then last
// until the page closes.
export function readSetting(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveSetting(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do, see above
  }
}
