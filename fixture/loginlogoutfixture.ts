import {test as base, Page} from '@playwright/test'
import loginData from '../testData/loginData.json'

type myFixture={
    loginpage : Page;
    logout: void;
}

export const test = base.extend<myFixture>({

loginpage : async({page},use)=>{
       // ========== SETUP PHASE ==========
await page.goto(loginData.applicationURL);
await page.getByPlaceholder("Username").fill(loginData.username); // read username and password data from JSON file.
await page.getByPlaceholder("Password").fill(loginData.password);
await page.locator("//*[@value='Login']").click(); 
await use(page); 
},

// TEARDOWN FIXTURE: Logout
logout : async({loginpage},use)=>{
await use();
await loginpage.locator("//a[text()='Logout']").click();
console.log('log out done')
}
});