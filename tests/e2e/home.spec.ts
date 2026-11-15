import { expect, test } from "@playwright/test";

test.describe("customer storefront", () => {
  test("home page loads with its main heading", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/AFTERHOURS/i);
    await expect(
      page.getByRole("heading", { name: "Welcome to AFTERHOURS" }),
    ).toBeVisible();
  });

  test("shows a success toast after the toast demo button is clicked", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Test Toast" }).click();

    await expect(page.getByText("Toast is working!")).toBeVisible();
  });
});
