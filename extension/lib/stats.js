/**
 * Local "time saved" counter. It stores only a count of sites checked and the date it started,
 * never which sites. Sites already counted this browser session are remembered in session storage
 * (cleared when the browser closes) so reopening the popup does not inflate the count.
 */

export const STATS_KEY = "c3nsor_stats_v1";
export const SEEN_KEY = "c3nsor_stats_seen_v1";
const MAX_SEEN = 200;

/**
 * Estimate, not a measurement: the seconds a person would spend finding and reading a policy
 * versus reading a c3nsor result. Replace with the measured median from the time-saved sessions.
 */
export const MANUAL_READ_SECONDS = 150;
export const C3NSOR_READ_SECONDS = 15;
export const SECONDS_SAVED_PER_SITE = MANUAL_READ_SECONDS - C3NSOR_READ_SECONDS;

/** @param {number} count */
export function estimateSecondsSaved(count) {
  const n = Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
  return n * SECONDS_SAVED_PER_SITE;
}

/**
 * Friendly one-line summary for the popup.
 * @param {number} count sites checked
 */
export function formatTimeSaved(count) {
  const n = Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
  if (n === 0) {
    return `Check a site and c3nsor estimates the reading time you save (about ${Math.round(SECONDS_SAVED_PER_SITE / 60)} min each).`;
  }
  const seconds = estimateSecondsSaved(n);
  const amount =
    seconds < 90
      ? `${seconds} sec`
      : seconds < 3600
        ? `${Math.round(seconds / 60)} min`
        : `${(seconds / 3600).toFixed(1)} hr`;
  const sites = n === 1 ? "1 site" : `${n} sites`;
  return `About ${amount} of reading saved across ${sites} (estimate)`;
}

/**
 * @param {unknown} raw
 * @returns {{ sitesChecked: number, since: string|null }}
 */
export function normalizeStats(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  const count = Number(data.sitesChecked);
  return {
    sitesChecked: Number.isFinite(count) && count > 0 ? Math.floor(count) : 0,
    since: typeof data.since === "string" ? data.since : null,
  };
}

/** @param {{ get: Function }} [local] */
export async function getStats(local = chrome.storage.local) {
  const data = await local.get(STATS_KEY);
  return normalizeStats(data?.[STATS_KEY]);
}

/**
 * Count a site once per browser session.
 * @param {string} domain
 * @param {{ local?: { get: Function, set: Function }, session?: { get: Function, set: Function } }} [areas]
 * @returns {Promise<boolean>} true when the count went up
 */
export async function recordSiteCheck(
  domain,
  { local = chrome.storage.local, session = chrome.storage.session } = {},
) {
  if (typeof domain !== "string" || !domain) return false;
  const seenData = await session.get(SEEN_KEY);
  const seen = Array.isArray(seenData?.[SEEN_KEY]) ? seenData[SEEN_KEY] : [];
  if (seen.includes(domain)) return false;
  await session.set({ [SEEN_KEY]: [...seen, domain].slice(-MAX_SEEN) });

  const stats = await getStats(local);
  await local.set({
    [STATS_KEY]: {
      sitesChecked: stats.sitesChecked + 1,
      since: stats.since || new Date().toISOString().slice(0, 10),
    },
  });
  return true;
}

/** @param {{ remove: Function }} [local] @param {{ remove: Function }} [session] */
export async function resetStats(
  local = chrome.storage.local,
  session = chrome.storage.session,
) {
  await local.remove(STATS_KEY);
  await session.remove(SEEN_KEY);
}
