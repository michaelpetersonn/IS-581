/**
 * Checks for sign-up / cookie-consent detection and the alert panel's message gate
 * (lib/moment.js, lib/messages.js). Run: node --test scripts/verify-moment.mjs
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import vm from "node:vm";
import { panelDismissalHost } from "../lib/messages.js";
import {
  classifyMoment,
  collectMomentSignals,
  pickHighlights,
  sanitizeSignals,
} from "../lib/moment.js";

const empty = {
  passwordFields: 0,
  emailFields: 0,
  buttons: [],
  headings: [],
  banners: [],
};

test("a sign-up form is a sign-up moment", () => {
  assert.equal(
    classifyMoment({
      ...empty,
      passwordFields: 1,
      emailFields: 1,
      buttons: ["Create account"],
    }),
    "signup",
  );
  assert.equal(
    classifyMoment({ ...empty, passwordFields: 1, headings: ["Join now"] }),
    "signup",
  );
});

test("a confirm-password field alone means sign-up", () => {
  assert.equal(
    classifyMoment({ ...empty, passwordFields: 2, buttons: ["Continue"] }),
    "signup",
  );
});

test("a login-only form is not a moment", () => {
  assert.equal(
    classifyMoment({
      ...empty,
      passwordFields: 1,
      emailFields: 1,
      buttons: ["Log in"],
      headings: ["Welcome back"],
    }),
    null,
  );
});

test("a cookie banner with choices is a consent moment", () => {
  assert.equal(
    classifyMoment({
      ...empty,
      banners: ["We use cookies to personalize ads. Accept all Decline"],
    }),
    "consent",
  );
});

test("consent wins when a page has both a banner and a form", () => {
  assert.equal(
    classifyMoment({
      ...empty,
      passwordFields: 2,
      banners: ["This site uses cookies. Accept"],
    }),
    "consent",
  );
});

test("plain pages and non-cookie dialogs are not moments", () => {
  assert.equal(classifyMoment(empty), null);
  assert.equal(
    classifyMoment({ ...empty, banners: ["Subscribe to our newsletter"] }),
    null,
  );
  assert.equal(
    classifyMoment({ ...empty, banners: ["Cookie recipes for the holidays"] }),
    null,
  );
  assert.equal(classifyMoment(undefined), null);
  assert.equal(classifyMoment("<script>"), null);
});

test("sanitizeSignals clamps untrusted page data", () => {
  const s = sanitizeSignals({
    passwordFields: 1e9,
    emailFields: -3,
    buttons: ["x".repeat(5000), 42, ...Array(50).fill("ok")],
    headings: "nope",
    banners: [null],
  });
  assert.equal(s.passwordFields, 50);
  assert.equal(s.emailFields, 0);
  assert.equal(s.buttons.length, 12);
  assert.equal(s.buttons[0].length, 300);
  assert.deepEqual(s.headings, []);
  assert.deepEqual(s.banners, []);
});

test("pickHighlights names at most two matched checkpoints, most decision-relevant first", () => {
  const found = { found: true };
  assert.deepEqual(
    pickHighlights({
      collected: found,
      used: found,
      shared: found,
      advertising: found,
      choices: found,
    }),
    ["Mentions sale / sharing", "Shares your data with others"],
  );
  assert.deepEqual(pickHighlights({ choices: found }), [
    "Offers opt-out or deletion choices",
  ]);
  assert.deepEqual(pickHighlights({ collected: { found: false } }), []);
  assert.deepEqual(pickHighlights(undefined), []);
});

const ID = "abcdefghijklmnopabcdefghijklmnop";

test("panelDismissalHost trusts Chrome's sender.tab, not the message payload", () => {
  const sender = { id: ID, tab: { url: "https://shop.example/signup?x=1" } };
  assert.equal(
    panelDismissalHost(
      { type: "PANEL_DISMISSED", host: "evil.example" },
      sender,
      ID,
    ),
    "shop.example",
  );
});

test("panelDismissalHost rejects other messages, senders, and tabs", () => {
  const sender = { id: ID, tab: { url: "https://shop.example/" } };
  assert.equal(panelDismissalHost({ type: "CLEAR_CACHE" }, sender, ID), null);
  assert.equal(panelDismissalHost(null, sender, ID), null);
  assert.equal(
    panelDismissalHost(
      { type: "PANEL_DISMISSED" },
      { ...sender, id: "other" },
      ID,
    ),
    null,
  );
  assert.equal(
    panelDismissalHost({ type: "PANEL_DISMISSED" }, undefined, ID),
    null,
  );
  assert.equal(
    panelDismissalHost({ type: "PANEL_DISMISSED" }, { id: ID }, ID),
    null,
  );
  assert.equal(
    panelDismissalHost(
      { type: "PANEL_DISMISSED" },
      { id: ID, tab: { url: "chrome://settings" } },
      ID,
    ),
    null,
  );
});

test("collectMomentSignals is self-contained, since executeScript serializes only its source", () => {
  const node = {
    value: "",
    textContent: "  We use cookies.   Accept all ",
    getBoundingClientRect: () => ({ width: 100, height: 20 }),
  };
  const sandbox = {
    document: { querySelectorAll: () => [node] },
    getComputedStyle: () => ({ visibility: "visible", display: "block" }),
  };
  const signals = JSON.parse(
    vm.runInNewContext(
      `JSON.stringify((${collectMomentSignals.toString()})())`,
      sandbox,
    ),
  );
  assert.equal(signals.passwordFields, 1);
  assert.deepEqual(signals.banners, ["We use cookies. Accept all"]);
  assert.equal(classifyMoment(signals), "consent");
});
