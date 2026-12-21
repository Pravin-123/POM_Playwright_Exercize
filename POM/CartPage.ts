import { Page, Locator, expect } from "@playwright/test";
import { HeaderComponent } from "../components/HeaderComponent";

export class CartPage {
  page: Page;
  cartProduct: Locator;
  header: HeaderComponent;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderComponent(page);
    this.cartProduct = page.locator("#item_4_title_link");
  }

  async getProductName() {
    console.log(await this.cartProduct.textContent());
    await expect(this.cartProduct).toHaveText("Sauce Labs Backpack");
    await this.page.waitForTimeout(3000);
  }
}
