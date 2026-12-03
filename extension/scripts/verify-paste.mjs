/**
 * Checks for the paste-policy-text fallback helpers (lib/clean.js).
 * Run: node --test scripts/verify-paste.mjs
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  looksAnalyzablePolicy,
  looksLikeHtml,
  pastedToPlainText,
} from "../lib/clean.js";

test("pasted plain text is tidied, not stripped as HTML", () => {
  const text = pastedToPlainText("  We collect data when x < y and y > z.\r\n");
  assert.equal(text, "We collect data when x < y and y > z.");
});

test("pasted page source is converted to plain text", () => {
  const text = pastedToPlainText(
    "<html><body><h1>Privacy</h1><p>We share data.</p><script>x()</script></body></html>",
  );
  assert.match(text, /We share data\./);
  assert.doesNotMatch(text, /<|x\(\)/);
});

test("looksLikeHtml spots page source but not prose", () => {
  assert.equal(looksLikeHtml("<div>hello</div>"), true);
  assert.equal(looksLikeHtml("We use cookies < 30 days"), false);
  assert.equal(looksLikeHtml(null), false);
});

test("a short or unrelated paste is not analyzable", () => {
  assert.equal(looksAnalyzablePolicy(pastedToPlainText("hello world")), false);
});
