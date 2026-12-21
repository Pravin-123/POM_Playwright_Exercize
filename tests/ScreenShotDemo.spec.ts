import { test, expect } from "@playwright/test";

test("Verify Viewport screenshot demo", async({page})=>{
await page.goto("https://www.testmuai.com/selenium-playground/input-form-demo/");
await page.waitForTimeout(3000);
//save path
const currentDateTime = new Date()
    .toISOString()
    .replace(/:/g, '-')
    .replace(/\./g, '-');
await page.screenshot({path:`D:/POM_Playwright/ScreenShot/ScreenShotViewport_${currentDateTime}.png`}) //

});


test("Verify fullscreen demo", async({page})=>{
await page.goto("https://www.testmuai.com/selenium-playground/input-form-demo/");
await page.waitForTimeout(3000);
//save path
const currentDateTime = new Date()
    .toISOString()
    .replace(/:/g, '-')
    .replace(/\./g, '-');
await page.screenshot({path:`D:/POM_Playwright/ScreenShot/FullScreenShot_${currentDateTime}.png`, fullPage:  true});

});


test("Verify particular element screen shot demo", async({page})=>{
await page.goto("https://www.testmuai.com/selenium-playground/input-form-demo/");
await page.waitForTimeout(3000);
//save path
const currentDateTime = new Date()
    .toISOString()
    .replace(/:/g, '-')
    .replace(/\./g, '-');

await page.locator("//h1[text()='Form Demo']").isVisible();
await page.locator("//h1[text()='Form Demo']").screenshot({path:`D:/POM_Playwright/ScreenShot/ParticularElemet_${currentDateTime}.png`});

});
