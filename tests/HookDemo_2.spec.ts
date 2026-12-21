import { test, expect, Page } from "@playwright/test";

let page: Page;

test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.locator("//*[@value='Login']").click();
});

test.afterAll(async () => {
  await page.waitForTimeout(2000);
  await page.locator("//button[@id='react-burger-menu-btn']").click();
  await page.waitForTimeout(2000);
  await page.locator("//a[text()='Logout']").click();
  await page.waitForTimeout(2000);
});

test("Verify inventroy page demo", async () => {
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await page.waitForTimeout(2000);
});

test("Add to Cart demo", async () => {
  await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
  await page.locator("//span[@class='shopping_cart_badge']").click();
  await expect(page).toHaveTitle("Swag Labs1");
  await page.waitForTimeout(2000);
});


