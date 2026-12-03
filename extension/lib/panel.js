/**
 * The sign-up / cookie-consent alert panel. `showAlertPanel` is injected into the page with
 * scripting.executeScript `func`, so it must stay self-contained (no imports, no outer scope).
 * It builds DOM with textContent only and lives in a shadow root so page CSS cannot restyle it.
 * The panel holds nothing secret (a count and two fixed labels), so the root is left open for tests.
 */

/**
 * @param {{ moment?: string, count?: number, highlights?: string[] }} data built by the service worker
 * @returns {boolean} true when a panel was added
 */
export function showAlertPanel(data) {
  const hostId = "c3nsor-alert-panel";
  if (document.getElementById(hostId)) return false;

  const moment = data?.moment === "consent" ? "consent" : "signup";
  const count = Math.max(0, Math.min(5, Math.floor(Number(data?.count) || 0)));
  const highlights = (Array.isArray(data?.highlights) ? data.highlights : [])
    .filter((t) => typeof t === "string")
    .slice(0, 2)
    .map((t) => t.slice(0, 60));
  if (!count || !document.body) return false;

  const host = document.createElement("div");
  host.id = hostId;
  host.style.cssText =
    "all: initial; position: fixed; right: 16px; bottom: 16px; z-index: 2147483647;";
  const root = host.attachShadow({ mode: "open" });

  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`
      .card { box-sizing: border-box; width: 300px; padding: 14px 16px; background: #fff; color: #1c1e21;
        border: 1px solid #d8d8d8; border-left: 5px solid #b42318; box-shadow: 6px 6px 0 #101010;
        font: 13px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
      .brand { margin: 0 0 4px; font-size: 11px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #b42318; }
      .title { margin: 0 0 6px; font-size: 15px; font-weight: 700; }
      p { margin: 0 0 6px; }
      ul { margin: 0 0 8px; padding-left: 18px; }
      li { margin: 2px 0; }
      .hint { color: #65676b; font-size: 12px; }
      button { margin-top: 4px; padding: 6px 10px; border: 1px solid #101010; background: #101010; color: #fff;
        font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }
    `);
    root.adoptedStyleSheets = [sheet];
  } catch {
    // Unstyled but readable if constructable stylesheets are unavailable.
  }

  const card = document.createElement("section");
  card.className = "card";
  card.setAttribute("role", "status");
  card.setAttribute("aria-label", "c3nsor privacy alert");

  const brand = document.createElement("p");
  brand.className = "brand";
  brand.textContent = "c3nsor";

  const title = document.createElement("p");
  title.className = "title";
  title.textContent =
    moment === "consent" ? "Before you accept cookies" : "Before you sign up";

  const summary = document.createElement("p");
  summary.textContent = `This site’s privacy policy matches ${count} of 5 checkpoints.`;

  card.append(brand, title, summary);

  if (highlights.length) {
    const list = document.createElement("ul");
    for (const text of highlights) {
      const item = document.createElement("li");
      item.textContent = text;
      list.append(item);
    }
    card.append(list);
  }

  const hint = document.createElement("p");
  hint.className = "hint";
  hint.textContent =
    "Click the c3nsor icon in your toolbar for details and citations.";

  const dismiss = document.createElement("button");
  dismiss.type = "button";
  dismiss.textContent = "Dismiss";
  dismiss.addEventListener("click", () => {
    host.remove();
    try {
      chrome.runtime.sendMessage({ type: "PANEL_DISMISSED" });
    } catch {
      // Extension reloaded or unavailable; the panel is already gone.
    }
  });

  card.append(hint, dismiss);
  root.append(card);
  document.body.append(host);
  return true;
}
