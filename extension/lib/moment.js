/**
 * Spot the moments when a privacy check matters most: a sign-up form or a cookie-consent banner.
 * `collectMomentSignals` runs in the page (via scripting.executeScript `func`) and must stay
 * self-contained. Everything it returns is treated as untrusted and re-validated by
 * `sanitizeSignals` before `classifyMoment` looks at it.
 */

const MAX_ITEMS = 12;
const MAX_TEXT = 300;

const SIGNUP_RE =
  /\b(sign[\s-]?up|create (an |your |a new )?account|register|join (now|us|free|for free)|new account|get started)\b/i;
const CONSENT_RE = /\b(cookies?|consent|gdpr|tracking)\b/i;
const CONSENT_ACTION_RE =
  /\b(accept|agree|allow|reject|decline|deny|manage|preferences|customi[sz]e|got it|ok)\b/i;

/** Checkpoint ids in the order they matter most for a quick decision. */
const HIGHLIGHTS = [
  ["advertising", "Mentions sale / sharing"],
  ["shared", "Shares your data with others"],
  ["collected", "Collects personal data"],
  ["used", "Uses your data beyond the service"],
  ["choices", "Offers opt-out or deletion choices"],
];

/**
 * Collect small, text-only signals from the current page. Self-contained: no imports or outer scope.
 * @returns {{ passwordFields: number, emailFields: number, buttons: string[], headings: string[], banners: string[] }}
 */
export function collectMomentSignals() {
  const clip = (text, max) =>
    String(text || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max);
  const visible = (node) => {
    const rect = node.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return false;
    const style = getComputedStyle(node);
    return style.visibility !== "hidden" && style.display !== "none";
  };
  const shown = (selector) =>
    Array.from(document.querySelectorAll(selector)).filter(visible);

  const emailFields = shown(
    'input[type="email"], input[autocomplete="email"], input[name*="email" i]',
  ).length;
  const passwordFields = shown('input[type="password"]').length;
  const buttons = shown(
    'button, input[type="submit"], input[type="button"], a[role="button"]',
  )
    .slice(0, 40)
    .map((n) => clip(n.value || n.textContent, 60))
    .filter(Boolean);
  const headings = shown("h1, h2, legend")
    .slice(0, 10)
    .map((n) => clip(n.textContent, 80))
    .filter(Boolean);
  const banners = shown(
    '[id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i], [id*="gdpr" i], [class*="gdpr" i], [id*="onetrust" i], [role="dialog"], [role="alertdialog"]',
  )
    .slice(0, 8)
    .map((n) => clip(n.textContent, 300))
    .filter(Boolean);

  return { passwordFields, emailFields, buttons, headings, banners };
}

/** @param {unknown} list */
function textList(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((t) => typeof t === "string")
    .slice(0, MAX_ITEMS)
    .map((t) => t.slice(0, MAX_TEXT));
}

/** @param {unknown} n */
function count(n) {
  return Number.isFinite(n) && n > 0 ? Math.min(Math.floor(n), 50) : 0;
}

/**
 * @param {unknown} raw page-provided signals
 */
export function sanitizeSignals(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  return {
    passwordFields: count(data.passwordFields),
    emailFields: count(data.emailFields),
    buttons: textList(data.buttons),
    headings: textList(data.headings),
    banners: textList(data.banners),
  };
}

/**
 * @param {unknown} raw signals from collectMomentSignals
 * @returns {"consent"|"signup"|null}
 */
export function classifyMoment(raw) {
  const s = sanitizeSignals(raw);

  const consent = s.banners.some(
    (b) => CONSENT_RE.test(b) && CONSENT_ACTION_RE.test(b),
  );
  if (consent) return "consent";

  if (s.passwordFields === 0) return null;
  if (s.passwordFields >= 2) return "signup";
  const wording = [...s.buttons, ...s.headings].some((t) => SIGNUP_RE.test(t));
  return wording ? "signup" : null;
}

/**
 * The (up to two) most decision-relevant checkpoints that matched, as short plain labels.
 * @param {Record<string, { found?: boolean }>|undefined} findings
 * @returns {string[]}
 */
export function pickHighlights(findings) {
  if (!findings || typeof findings !== "object") return [];
  return HIGHLIGHTS.filter(([id]) => findings[id]?.found)
    .slice(0, 2)
    .map(([, label]) => label);
}
