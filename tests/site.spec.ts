import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import { pages } from "../src/config/pages.ts";

const paths = pages.filter((page) => page.path !== "/404/").map((page) => page.path);

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  const summary = results.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help} (${violation.nodes.map((node) => node.target.join(" ")).join(", ")})`,
  );
  expect(summary, "accessibility violations").toEqual([]);
}

for (const path of paths) {
  test.describe(`page ${path}`, () => {
    for (const colorScheme of ["light", "dark"] as const) {
      test(`is accessible and error-free in ${colorScheme} mode`, async ({ page }) => {
        const errors = collectErrors(page);
        await page.emulateMedia({ colorScheme });
        await page.goto(path);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("main")).toBeVisible();
        // Scroll through the page so lazily loaded components upgrade too.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 50));
          }
        });
        await page.waitForLoadState("networkidle");
        await expectAccessible(page);
        expect(errors, "console errors (including CSP violations)").toEqual([]);
      });
    }
  });
}

test("404 page is served for unknown URLs", async ({ page }) => {
  await page.goto("/does-not-exist/");
  await expect(page.locator("h1")).toContainText(/couldn.t find/);
});

test("skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("FAQ answers open and close", async ({ page }) => {
  await page.goto("/");
  const question = page.getByRole("button", { name: "How long until solar pays for itself?" });
  await question.scrollIntoViewIfNeeded();
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Most of our customers in Hamburg break even")).toBeVisible();
});

test("pricing tabs switch between customer types", async ({ page }) => {
  await page.goto("/pricing/");
  const business = page.getByRole("tab", { name: "Businesses" });
  await business.click();
  await expect(business).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("heading", { name: "Workshop" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Solar Start" })).toBeHidden();
});

test("contact form explains what is missing", async ({ page }) => {
  await page.goto("/contact/");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please fill in name.")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();
  await expect(page).toHaveURL(/\/contact\/$/);
});

test("theme switch changes and remembers the color scheme", async ({ page }) => {
  await page.goto("/");
  await page.locator("footer").scrollIntoViewIfNeeded();
  const dark = page.getByRole("radio", { name: "Dark" });
  await dark.click();
  await expect(page.locator("html")).toHaveAttribute("data-color-scheme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-color-scheme", "dark");
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("menu opens, links work and Escape closes it", async ({ page }) => {
    await page.goto("/");
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    const nav = page.getByRole("navigation", { name: "Main (mobile)" });
    await expect(nav).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(nav).toBeHidden();
    await expect(menu).toBeFocused();
    await menu.click();
    await nav.getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/\/pricing\/$/);
  });
});
