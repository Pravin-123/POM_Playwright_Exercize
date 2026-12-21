import {expect, test} from '@playwright/test';
import { LoginPage } from '../POM/LoginPage';   
import { PIMPage } from '../POM/PIMPage';

test('Login test', async ({ page }) => {
    const loginPageObj= new LoginPage(page);
    const addEmployeePageObj = new PIMPage(page);
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await loginPageObj.login('Admin', 'admin123');
    await addEmployeePageObj.addEmployee('John', 'K', 'Doe', 'JohnDoe123', 'Password123!', 'Password123!');

});

test('Verify employee Required fields test', async ({ page }) => {
    const loginPageObj= new LoginPage(page);
    const addEmployeePageObj = new PIMPage(page);
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await loginPageObj.login('Admin', 'admin123');
    await addEmployeePageObj.addEmployee('John', 'K', 'Doe', 'JohnDoe123', 'Password123!', 'Password123!');
    await addEmployeePageObj.VerifyAddEmployeeRequiredDetailsCheck();

}); 
