/**
 * End-to-end tests for the sign-up / cookie-consent alert panel. The extension copy is granted
 * every http(s) site, standing in for the user having clicked "Turn on red alerts".
 */
import { expect, test } from "./fixtures.mjs";

test.use({ backgroundAccess: true });

const PANEL = "#c3nsor-alert-panel";
// Cookie banners can appear after load, so the extension looks a second time after ~1.8 s.
const SETTLE_MS = 3500;

async function waitForBadge(badgeText, page) {
  await expect.poll(() => badgeText(page), { timeout: 15_000 }).toBe("5");
}

test("a sign-up page gets an alert panel with the matched checkpoints", async ({
  context,
  badgeText,
}) => {
  const page = await context.newPage();
  await page.goto("/fixtures/signup/");

  await expect(page.locator(`${PANEL} .title`)).toHaveText(
    "Before you sign up",
    { timeout: 15_000 },
  );
  await expect(page.locator(`${PANEL} .card`)).toContainText(
    "matches 5 of 5 checkpoints",
  );
  await expect(page.locator(`${PANEL} li`)).toHaveText([
    "Mentions sale / sharing",
    "Shares your data with others",
  ]);
  expect(await badgeText(page)).toBe("5");
});

test("a cookie banner gets an alert panel before accepting", async ({
  context,
}) => {
  const page = await context.newPage();
  await page.goto("/fixtures/consent/");
  await expect(page.locator(`${PANEL} .title`)).toHaveText(
    "Before you accept cookies",
    { timeout: 15_000 },
  );
});

test("a cookie banner that appears after load still gets the panel", async ({
  context,
}) => {
  const page = await context.newPage();
  await page.route("**/fixtures/consent/late.html", async (route) => {
    await route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html><body><h1>Shop</h1>
        <a href="/fixtures/shop/privacy.html">Privacy Policy</a>
        <script src="/fixtures/consent/late.js"></script></body></html>`,
    });
  });
  await page.route("**/fixtures/consent/late.js", async (route) => {
    await route.fulfill({
      contentType: "text/javascript",
      body: `setTimeout(() => {
        const d = document.createElement("div");
        d.id = "cookie-banner";
        d.innerHTML = "<p>We use cookies.</p><button>Accept all</button>";
        document.body.append(d);
      }, 900);`,
    });
  });
  await page.goto("/fixtures/consent/late.html");
  await expect(page.locator(`${PANEL} .title`)).toHaveText(
    "Before you accept cookies",
    { timeout: 15_000 },
  );
});

test("plain pages and login-only pages get no panel", async ({
  context,
  badgeText,
}) => {
  for (const path of ["/fixtures/shop/", "/fixtures/login/"]) {
    const page = await context.newPage();
    await page.goto(path);
    await waitForBadge(badgeText, page);
    await page.waitForTimeout(SETTLE_MS);
    await expect(page.locator(PANEL), path).toHaveCount(0);
  }
});

test("Dismiss removes the panel and it stays away for that site", async ({
  context,
  badgeText,
}) => {
  const page = await context.newPage();
  await page.goto("/fixtures/signup/");
  await expect(page.locator(PANEL)).toHaveCount(1, { timeout: 15_000 });

  await page.locator(`${PANEL} button`).click();
  await expect(page.locator(PANEL)).toHaveCount(0);

  await page.reload();
  await waitForBadge(badgeText, page);
  await page.waitForTimeout(SETTLE_MS);
  await expect(page.locator(PANEL)).toHaveCount(0);
});

test("turning the panel off in settings keeps it away", async ({
  context,
  serviceWorker,
  badgeText,
}) => {
  await serviceWorker.evaluate(() =>
    chrome.storage.local.set({ c3nsor_settings_v1: { showPanel: false } }),
  );
  const page = await context.newPage();
  await page.goto("/fixtures/signup/");
  await waitForBadge(badgeText, page);
  await page.waitForTimeout(SETTLE_MS);
  await expect(page.locator(PANEL)).toHaveCount(0);
});
