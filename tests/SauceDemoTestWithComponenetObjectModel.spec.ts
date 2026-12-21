import { test, expect } from "@playwright/test";
import { LoginPage } from "../POM/LoginPage";
import { ProductListPage } from "../POM/ProductListPage";
import { CartPage } from "../POM/CartPage";

test("validate Loginb", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  const loginPageObj = new LoginPage(page);
  await loginPageObj.login("standard_user", "secret_sauce");
});

test("validate Product page", async ({ page }) => {
  //const loginPageObj = new LoginPage(page);
  await page.goto("https://www.saucedemo.com/");
  const loginPageObj = new LoginPage(page);
  await loginPageObj.login("standard_user", "secret_sauce");
  const productPageObj = new ProductListPage(page);
  await productPageObj.clickOnProduct();
  await productPageObj.header.burgerMenuOpenClose();
});

test("click on Cart product", async ({ page }) => {
  //const loginPageObj = new LoginPage(page);
  await page.goto("https://www.saucedemo.com/");
  const loginPageObj = new LoginPage(page);
  await loginPageObj.login("standard_user", "secret_sauce");
  const productPageObj = new ProductListPage(page);
  await productPageObj.clickOnProduct();
  const cartPageObj = new CartPage(page);
  await cartPageObj.getProductName();
  await cartPageObj.header.burgerMenuOpenClose();
});
