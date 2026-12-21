//auto suggestion using playwright

import { test, expect  } from "@playwright/test";

test('Verify auto suggestion demo', async({page})=>{
 
    await page.goto("https://www.youtube.com/@LetsLearnQA");
    await page.getByPlaceholder('Search').fill("Playwright");
//await page.locator("//div[@class='ytSearchboxComponentInputBox ytSearchboxComponentInputBoxDark']")

   await page.waitForSelector("//div[@class='ytSuggestionComponentLeftContainer']");
    const allSuggestion = await page.locator("//div[@class='ytSuggestionComponentLeftContainer']");
    const allSuggestionList = await page.locator("//div[@class='ytSuggestionComponentLeftContainer']").count();
    console.log(allSuggestionList)
    let matchingIndex = -1;

//print all suggestion
for(let i=0; i< allSuggestionList; i++){ 
  //  await allSuggestion.isVisible();
    const listValue  = await allSuggestion.nth(i).textContent();
    console.log(listValue)
    if(listValue?.toLowerCase().includes('playwright with javascript')){
        console.log("Maching suggestion found!");
        matchingIndex = i;
    }
}
    await page.waitForTimeout(3000);
     // Step 3: Click after printing all suggestions
    if (matchingIndex !== -1) {
       await page.waitForTimeout(3000);
        await allSuggestion.nth(matchingIndex).click();
  await page.waitForTimeout(3000);
        console.log("Matching suggestion clicked!");

    } else {

        console.log("Matching suggestion not found!");

    }



})