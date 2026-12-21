//iframe
import { test, expect } from "@playwright/test";

test("iframe demo using framelocator and frame", async({page})=>{
await page.goto("https://jqueryui.com/autocomplete/");
//using framelocator
await page.frameLocator("//iframe[@class='demo-frame']").locator("//div[@class='ui-widget']/input[@id='tags']").fill("TS");
await page.waitForTimeout(3000);  

await page.frameLocator("//iframe[@class='demo-frame']").locator("//div[@class='ui-widget']/input[@id='tags']").clear();
const frameMethod = await page.frame({url: /resources\/demos\/autocomplete\/default\.html/});

// Verify frame exists
    if (!frameMethod) {
        throw new Error("Frame not found!");
    } else{
        console.log("Frame found")
        await frameMethod?.locator("//div[@class='ui-widget']/input[@id='tags']").fill("JavaScript test");
        await page.waitForTimeout(3000); 
    }
});


test("Verify all frames", async ({ page }) => {

    await page.goto("https://demoqa.com/frames");
    await page.waitForTimeout(10000); 

    const allFrames = page.frames();

    console.log("Total Frames: " + allFrames.length);

    for (const frame of allFrames) {

        console.log("Name: " + frame.name());

        console.log("URL: " + frame.url());

    }

});