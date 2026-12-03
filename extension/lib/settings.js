/** Local-only display settings (chrome.storage.local). Nothing here leaves the device. */

export const SETTINGS_KEY = "c3nsor_settings_v1";

export const DEFAULT_SETTINGS = Object.freeze({
  showTimeSaved: true,
  showPanel: true,
});

/**
 * @param {unknown} raw
 * @returns {{ showTimeSaved: boolean, showPanel: boolean }}
 */
export function normalizeSettings(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  return {
    showTimeSaved:
      typeof data.showTimeSaved === "boolean"
        ? data.showTimeSaved
        : DEFAULT_SETTINGS.showTimeSaved,
    showPanel:
      typeof data.showPanel === "boolean"
        ? data.showPanel
        : DEFAULT_SETTINGS.showPanel,
  };
}

/** @param {{ get: Function }} [area] */
export async function getSettings(area = chrome.storage.local) {
  const data = await area.get(SETTINGS_KEY);
  return normalizeSettings(data?.[SETTINGS_KEY]);
}

/**
 * @param {Partial<{ showTimeSaved: boolean, showPanel: boolean }>} patch
 * @param {{ get: Function, set: Function }} [area]
 */
export async function updateSettings(patch, area = chrome.storage.local) {
  const next = normalizeSettings({ ...(await getSettings(area)), ...patch });
  await area.set({ [SETTINGS_KEY]: next });
  return next;
}
