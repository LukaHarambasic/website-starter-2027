import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import { getPage, navPages, pages } from "../src/config/pages.ts";
import { theme } from "../src/config/theme.ts";
import { ui } from "../src/config/ui-text.ts";

const paths = pages.filter((page) => page.path !== "/404/").map((page) => page.path);
const contentPaths = pages.filter((page) => page.kind === "content").map((page) => page.path);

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

/*
 * Design standard 1: on a 1440 x 900 screen the page's main photo (the image
 * rendered with `priority`) shows on the first screen. A big headline and a
 * fact list above it push it out of view and leave the first screen empty.
 * Pages without a priority image (a Statement hero) are fine.
 */
test.describe("first screen", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  for (const path of contentPaths) {
    test(`${path} shows its main photo on the first screen`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "desktop", "Checked once, at desktop size.");
      await page.goto(path);
      const photo = page.locator('main img[fetchpriority="high"]').first();
      test.skip((await photo.count()) === 0, "This page has no main photo.");
      const box = await photo.boundingBox();
      expect(box, "main photo is rendered").not.toBeNull();
      if (!box) return;
      const visible = Math.min(box.y + box.height, 900) - Math.max(box.y, 0);
      expect(
        visible,
        `main photo starts ${String(Math.round(box.y))} px from the top; at least a third of it must show on the first screen`,
      ).toBeGreaterThanOrEqual(Math.min(box.height / 3, 200));
    });
  }
});

test("404 page is served for unknown URLs", async ({ page }) => {
  await page.goto("/does-not-exist/");
  await expect(page).toHaveTitle(new RegExp(getPage("/404/").title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  await expect(page.locator("h1")).toHaveCount(1);
});

test("skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: ui.skipToContent });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

/*
 * The tests below find the components on whichever page uses them, so they
 * keep working after the demo content is replaced. A test is skipped when no
 * page uses the component.
 */
async function firstPageWith(page: Page, element: string): Promise<boolean> {
  for (const path of contentPaths) {
    await page.goto(path);
    const found = page.locator(element).first();
    if ((await found.count()) === 0) continue;
    // Components load their JavaScript when they come near the viewport.
    await found.scrollIntoViewIfNeeded();
    const tag = element.split(/[[.\s]/)[0] ?? element;
    if (tag.includes("-")) await page.evaluate((name) => customElements.whenDefined(name), tag);
    return true;
  }
  return false;
}

test("FAQ answers open and close", async ({ page }) => {
  test.skip(!(await firstPageWith(page, "ui-accordion")), "No page has an FAQ.");
  const triggers = page.locator("ui-accordion button[aria-expanded]");
  const question = (await triggers.count()) > 1 ? triggers.nth(1) : triggers.first();
  await question.scrollIntoViewIfNeeded();
  const before = await question.getAttribute("aria-expanded");
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", before === "true" ? "false" : "true");
});

test("tabs switch panels", async ({ page }) => {
  test.skip(!(await firstPageWith(page, "ui-tabs")), "No page has tabs.");
  const tabs = page.locator("ui-tabs").first().getByRole("tab");
  test.skip((await tabs.count()) < 2, "Only one tab.");
  await tabs.first().scrollIntoViewIfNeeded();
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.first()).toHaveAttribute("aria-selected", "false");
});

test("contact form explains what is missing", async ({ page }) => {
  test.skip(!(await firstPageWith(page, "form[data-netlify]")), "No page has a contact form.");
  const url = page.url();
  await page.locator("form[data-netlify] button[type=submit]").click();
  await expect(page.getByText(ui.fieldMissing(ui.formName))).toBeVisible();
  await expect(page.getByRole("textbox", { name: ui.formName })).toBeFocused();
  expect(page.url()).toBe(url);
});

test("theme switch changes and remembers the color scheme", async ({ page }) => {
  test.skip(!theme.darkMode, "Dark mode is off.");
  await page.goto("/");
  await page.locator("footer").scrollIntoViewIfNeeded();
  const dark = page.getByRole("radio", { name: ui.themeDark });
  await dark.click();
  await expect(page.locator("html")).toHaveAttribute("data-color-scheme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-color-scheme", "dark");
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("menu opens, links work and Escape closes it", async ({ page }) => {
    const target = navPages.at(-1);
    test.skip(!target, "No pages in the navigation.");
    await page.goto("/");
    const menu = page.getByRole("button", { name: ui.menu });
    await menu.click();
    const nav = page.getByRole("navigation", { name: ui.mainNavMobile });
    await expect(nav).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(nav).toBeHidden();
    await expect(menu).toBeFocused();
    await menu.click();
    await nav.getByRole("link", { name: target?.nav, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${target?.path ?? ""}$`));
  });
});
