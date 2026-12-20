import { test, expect } from "@playwright/test";

test.describe("Jurnal Nusantara Browser E2E", () => {
  test("homepage renders masthead, featured headline, and health endpoint", async ({
    page,
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.ok()).toBe(true);
    const healthJson = await healthRes.json();
    expect(["ok", "degraded"]).toContain(healthJson.status);

    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText("Jurnal").first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Bisnis Lokal/i }).first()
    ).toBeVisible();
  });

  test("404 fallback page renders cleanly for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/route-does-not-exist-404");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/"]')).toBeVisible();
  });

  test("article detail, category archive, and search flow work cleanly", async ({
    page,
  }) => {
    await page.goto("/kategori/bisnis-lokal");
    await expect(page.locator("h1")).toContainText(/Bisnis Lokal/i);

    await page.goto("/artikel/umkm-kopi-lokal-ekspor");
    await expect(page.locator("h1")).toContainText(/UMKM Kopi Lokal/i);
    await expect(
      page.getByRole("button", { name: /Simpan Bacaan/i })
    ).toBeVisible();

    await page.goto("/cari?q=kopi");
    await expect(page.locator("h1")).toContainText(/Cari Artikel/i);
    await expect(page.getByText(/UMKM Kopi Lokal/i)).toBeVisible();
  });
});
