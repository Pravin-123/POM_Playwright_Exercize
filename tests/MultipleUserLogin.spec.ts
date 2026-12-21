import{test,expect} from  '@playwright/test'
import loginData from '../testData/multipleUserLoginData.json'

for(const user of loginData.users){

test(`Multiple user login test demo - ${user.username}- - ${user.password}`,async({page})=>{
await page.goto(loginData.applicationURL);
await page.getByPlaceholder("Username").fill(user.username); // read username and password data from JSON file.
await page.getByPlaceholder("Password").fill(user.password);
await page.locator("//*[@value='Login']").click();  
await page.waitForTimeout(2000);
await page.locator("//button[@id='react-burger-menu-btn']").click();
await page.waitForTimeout(2000);
await page.locator("//a[text()='Logout']").click();
await page.waitForTimeout(3000);
});
}
