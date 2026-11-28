import { expect, test, type Page } from "@playwright/test";

const DETAIL_ROUTES = [
  "/explorar/biblioteca/literatura-em-libras",
  "/explorar/biblioteca/contacao-de-historias",
];

async function visibleMainNav(page: Page) {
  const navs = await page.locator('nav[aria-label="Navegação principal"]').evaluateAll((elements) =>
    elements
      .map((nav) => {
        const rect = nav.getBoundingClientRect();
        return {
          visible:
            rect.width > 0 && rect.height > 0 && getComputedStyle(nav).display !== "none",
          text: nav.textContent ?? "",
          current: nav.querySelector('[aria-current="page"]')?.textContent ?? "",
        };
      })
      .filter((nav) => nav.visible),
  );

  expect(navs).toHaveLength(1);
  return navs[0];
}

async function expectExploreActive(page: Page) {
  const nav = await visibleMainNav(page);
  expect(nav.text).toContain("Explorar");
  expect(nav.current).toContain("Explorar");
}

test.describe("explore navigation in a build-time-enabled production artifact", () => {
  test("keeps Explore visible and active on direct access and reload of both cultural details", async ({ page }) => {
    for (const path of DETAIL_ROUTES) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expectExploreActive(page);

      await page.reload();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expectExploreActive(page);
    }
  });

  test("keeps Explore visible across home, discovery, library and client-side detail navigation", async ({ page }) => {
    await page.goto("/");
    const nav = await visibleMainNav(page);
    expect(nav.text).toContain("Explorar");

    await page.goto("/explorar");
    await expectExploreActive(page);

    await page.goto("/explorar/biblioteca");
    await expectExploreActive(page);

    await page.getByRole("link", { name: "Ver ficha de Literatura em Libras" }).click();
    await expect(page).toHaveURL(/\/explorar\/biblioteca\/literatura-em-libras$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectExploreActive(page);

    await page.goto("/explorar/biblioteca");
    await page.getByRole("link", { name: "Ver ficha de Contação de Histórias" }).click();
    await expect(page).toHaveURL(/\/explorar\/biblioteca\/contacao-de-historias$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectExploreActive(page);
  });
});
