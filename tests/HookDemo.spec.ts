import{test,expect} from  '@playwright/test'
 import loginData from '../testData/loginData.json'

test.beforeEach(async({page})=>{
await page.goto(loginData.applicationURL);
await page.getByPlaceholder("Username").fill(loginData.username); // read username and password data from JSON file.
await page.getByPlaceholder("Password").fill(loginData.password);
await page.locator("//*[@value='Login']").click();  
});

test.afterEach(async({page})=>{
await page.waitForTimeout(3000);
await page.locator("//button[@id='react-burger-menu-btn']").click();
await page.waitForTimeout(2000);
await page.locator("//a[text()='Logout']").click();
await page.waitForTimeout(5000);
});


test('Verify inventroy page demo', async({page}) =>{
await expect(page).toHaveURL(loginData.applicationURL)
});

test('Add to Cart demo', async({page}) =>{
await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
await page.locator("//span[@class='shopping_cart_badge']").click();
});

