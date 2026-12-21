import{test,expect} from "@playwright/test"
test('verify JS Alert demo', async({page})=>{
await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/");
await page.waitForTimeout(2000);
// Register dialog event listener first
page.on('dialog', async dialog =>{
    console.log(await dialog.message());
    await dialog.accept();
});
await page.locator("//p[text()='JavaScript Alerts']//button").click();
});

test('verify JS Confirm demo', async({page})=>{
await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/");
await page.waitForTimeout(2000);
// Register dialog event listener first
page.on('dialog', async dialog =>{
    console.log(await dialog.message());
    await dialog.accept();
    //await dialog.dismiss();
});
await page.locator("//p[text()='Confirm box:']//button").click();
});



test('verify JS Prompt demo', async({page})=>{
await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/");
await page.waitForTimeout(2000);
// Register dialog event listener first
page.on('dialog', async dialog =>{
    console.log(await dialog.message());
    await dialog.accept('Palywright TS!'); // accept(): it will enter text into textbox and will click on OK button
   
});
await page.locator("//p[text()='Prompt box:']//button").click();
await page.waitForTimeout(2000);
});


