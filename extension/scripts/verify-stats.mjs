/**
 * Checks for the local time-saved counter and display settings (lib/stats.js, lib/settings.js).
 * Run: node --test scripts/verify-stats.mjs
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_SETTINGS,
  getSettings,
  updateSettings,
} from "../lib/settings.js";
import {
  SECONDS_SAVED_PER_SITE,
  STATS_KEY,
  estimateSecondsSaved,
  formatTimeSaved,
  getStats,
  normalizeStats,
  recordSiteCheck,
  resetStats,
} from "../lib/stats.js";

/** Minimal in-memory stand-in for a chrome.storage area. */
function memoryArea() {
  const data = {};
  return {
    data,
    async get(key) {
      return key in data ? { [key]: data[key] } : {};
    },
    async set(items) {
      Object.assign(data, JSON.parse(JSON.stringify(items)));
    },
    async remove(key) {
      delete data[key];
    },
  };
}

test("estimateSecondsSaved multiplies sites by the per-site estimate", () => {
  assert.equal(estimateSecondsSaved(0), 0);
  assert.equal(estimateSecondsSaved(3), 3 * SECONDS_SAVED_PER_SITE);
  for (const bad of [-2, NaN, undefined, "x"]) {
    assert.equal(estimateSecondsSaved(bad), 0);
  }
});

test("formatTimeSaved labels the number as an estimate", () => {
  assert.match(formatTimeSaved(0), /Check a site/);
  assert.equal(
    formatTimeSaved(1),
    "About 2 min of reading saved across 1 site (estimate)",
  );
  assert.equal(
    formatTimeSaved(4),
    "About 9 min of reading saved across 4 sites (estimate)",
  );
  assert.match(formatTimeSaved(40), /hr/);
});

test("recordSiteCheck counts a site once per session and stores no domains locally", async () => {
  const local = memoryArea();
  const session = memoryArea();
  assert.equal(await recordSiteCheck("a.example", { local, session }), true);
  assert.equal(await recordSiteCheck("a.example", { local, session }), false);
  assert.equal(await recordSiteCheck("b.example", { local, session }), true);
  assert.equal((await getStats(local)).sitesChecked, 2);
  assert.doesNotMatch(JSON.stringify(local.data), /example/);
});

test("recordSiteCheck ignores empty domains", async () => {
  const local = memoryArea();
  const session = memoryArea();
  assert.equal(await recordSiteCheck("", { local, session }), false);
  assert.equal(await recordSiteCheck(undefined, { local, session }), false);
  assert.equal((await getStats(local)).sitesChecked, 0);
});

test("resetStats clears the count and the seen list", async () => {
  const local = memoryArea();
  const session = memoryArea();
  await recordSiteCheck("a.example", { local, session });
  await resetStats(local, session);
  assert.equal((await getStats(local)).sitesChecked, 0);
  assert.equal(await recordSiteCheck("a.example", { local, session }), true);
});

test("normalizeStats repairs bad stored values", () => {
  assert.deepEqual(normalizeStats(null), { sitesChecked: 0, since: null });
  assert.deepEqual(normalizeStats({ sitesChecked: "5", since: 3 }), {
    sitesChecked: 5,
    since: null,
  });
  assert.equal(normalizeStats({ sitesChecked: -1 }).sitesChecked, 0);
  assert.ok(STATS_KEY);
});

test("settings default on, persist patches, and ignore bad values", async () => {
  const local = memoryArea();
  assert.deepEqual(await getSettings(local), DEFAULT_SETTINGS);
  const next = await updateSettings({ showTimeSaved: false }, local);
  assert.deepEqual(next, { showTimeSaved: false, showPanel: true });
  assert.equal((await getSettings(local)).showTimeSaved, false);
  const bad = await updateSettings({ showPanel: "no" }, local);
  assert.equal(bad.showPanel, true);
});
