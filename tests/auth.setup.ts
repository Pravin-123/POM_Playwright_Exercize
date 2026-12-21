import{test as setup, expect} from '@playwright/test'

setup('authenticate', async({page})=>{
  // Perform authentication steps. Replace these actions with your own.
await page.goto("https://www.saucedemo.com/");
await page.getByPlaceholder("Username").fill("standard_user");
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.locator("//*[@value='Login']").click();  
await page.waitForTimeout(2000);
//await expect(page).toHaveURL(/inventory/);

//save storageState
await page.context().storageState({ path: 'auth/user.json'});
})