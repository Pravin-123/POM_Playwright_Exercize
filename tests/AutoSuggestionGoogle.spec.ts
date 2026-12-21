//auto suggestion using playwright

import { test, expect } from "@playwright/test";

test("Verify auto suggestion google search demo", async ({ page }) => {
  await page.goto("https://www.google.com/");
  await page.locator("//textarea[@class='gLFyf']").fill("Playwright");
  await page.waitForSelector("//ul[@class='G43f7e']/li//div[@class='pcTkSc']//div[@class='wM6W7d']"); //wait for  suggestion list to load on UI
  const allSuggestion = await page.locator("//ul[@class='G43f7e']/li//div[@class='pcTkSc']//div[@class='wM6W7d']"); 
  const allSuggestionList = await allSuggestion.count(); //get list size
  console.log(allSuggestionList);
  let matchingIndex = -1;

  //print all suggestion
  for (let i = 0; i < allSuggestionList; i++) {
    //  await allSuggestion.isVisible();
    const listValue = await allSuggestion.nth(i).textContent(); // print list one by one
    console.log(listValue);
    if (listValue?.toLowerCase().includes("playwright mcp")) {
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
});
