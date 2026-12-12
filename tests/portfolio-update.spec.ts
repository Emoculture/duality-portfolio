import { expect, test } from "@playwright/test";
import { portfolio } from "../src/data";

test("public profile and new project links work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Войти на сайт" }).click();
  await expect(page.locator("#about .identity")).toContainText("Алексей");
  await expect(page.getByText("Ваше имя", { exact: true })).toHaveCount(0);
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href", "https://github.com/Emoculture",
  );
  if (portfolio.email) {
    await expect(contact.getByRole("link", { name: /Написать на почту/ }))
      .toHaveAttribute("href", `mailto:${portfolio.email}`);
  }
  for (const [title, category, path] of [
    ["QuietMix", "ПРИЛОЖЕНИЕ ДЛЯ WINDOWS", "QuietMix/releases/tag/v1.0.2"],
    ["VibeCoder", "ИНДИ-ИГРА", "VibeCoder/releases/tag/v0.5.0"],
  ]) {
    await page.getByLabel("Фильтр проектов").selectOption({ label: category });
    await expect(page.locator("#projects article")).toHaveCount(1);
    await expect(page.getByRole("link", { name: `Открыть ${title}` }))
      .toHaveAttribute("href", `https://github.com/Emoculture/${path}`);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => window.innerWidth),
  );
});
