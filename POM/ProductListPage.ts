import { Page, Locator } from "@playwright/test";
import { HeaderComponent } from "../components/HeaderComponent";

export class ProductListPage {
  page: Page;
  addToCardButton: Locator;
  cardBadgeIcon: Locator;
  header: HeaderComponent;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderComponent(page);
    this.addToCardButton = page.locator("#add-to-cart-sauce-labs-backpack");
    this.cardBadgeIcon = page.locator(".shopping_cart_badge");
  }

  async clickOnProduct() {
    await this.addToCardButton.click();
    await this.page.waitForTimeout(3000);
    await this.cardBadgeIcon.click();
  }
  


}
