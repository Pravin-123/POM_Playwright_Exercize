import {test, expect} from '@playwright/test'

test('multitab demo', async({page, context})=>{

    // STEP 1: Open original page (TAB 1)
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // STEP 2: Listen for a newly opened tab
const pagePromise = context.waitForEvent('page');
    // STEP 3: Click the link that opens a new tab
await page.getByRole('link',{name:'OrangeHRM, Inc'}).click();
    // STEP 4: Capture the newly opened tab (TAB 2)
const  newPage= await pagePromise;
    // STEP 5: Wait for the new page to load
await newPage.waitForLoadState();
   // STEP 6: Print the new tab title
console.log("new page title: ", await newPage.title());
   // STEP 7: Perform an action on the new tab
await newPage.locator("(//a[text()='Contact Sales'])[1]").click();
  // STEP 8: Switch back to original tab
await page.bringToFront();
    // STEP 9: Print original tab title
console.log("Original / old page title: ", await page.title());
   // STEP 10: Wait for 5 seconds
await page.waitForTimeout(5000);

})