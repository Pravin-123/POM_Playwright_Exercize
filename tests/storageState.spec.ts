import{test,expect} from  '@playwright/test'



test('Verify inventroy page demo', async({page}) =>{
    await page.goto("https://www.saucedemo.com/inventory.html");
    await page.locator("//button[@id='react-burger-menu-btn']").click();
    await page.waitForTimeout(3000);
    await page.locator("//a[text()='Logout']").click();

});

test('Add to Cart demo', async({page}) =>{
await page.goto("https://www.saucedemo.com/inventory.html");
await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
await page.locator("//span[@class='shopping_cart_badge']").click();
});

  