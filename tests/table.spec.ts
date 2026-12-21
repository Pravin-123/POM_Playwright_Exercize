//table handling using typescript with playwright
import { test, expect } from "@playwright/test";

test.describe("Table Handling", () => {
  test("Verify table data", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/"); // Replace with the actual URL of the page containing the table
    const table = await page.locator("//table[@id='productTable']"); // Replace with the actual selector for the table
    const rows = await table.locator("tr").count();//numer of rows in the table
    console.log(`Table has ${rows} rows`);
    const columns = await table.locator("//tr//th").count(); //number of columns in the table
    console.log(`Table has ${columns} columns`);

    expect(await rows).toBe(6); //assertion for number of rows in the table
    expect(await columns).toBe(4); //assertion for number of columns in the table


//print all column of the table
    for (let i = 0; i < columns; i++) {
      const row = await table.locator("//tr//th").nth(i);
      const rowText = await row.textContent();  
      //const rowText2 = await row.allTextContents();
      console.log(`Table column : ${rowText}`);
     //console.log(rowText2);
    }
    // print all row data the table
    for (let i = 0; i < rows; i++) {
      const row = await table.locator("tr").nth(i);
      const rowText = await row.allTextContents(); // Get all text contents of the row
      console.log(); // Print a blank line
      //print space between results of each row of the table
      const rowTextWithSpaces = rowText.join(" | "); // Join the text contents with a space
      console.log(`Table row ${i + 1}: ${rowTextWithSpaces}`); // Print the row number and the text contents
    }

    // select checkbox of the row which has product name as "Laptop"
    const productNameToSelect = "Laptop";
    const rowToSelect = await table.locator(`//tr[td[text()='${productNameToSelect}']]`); // Find the row with the specified product name
    const checkboxToSelect = await rowToSelect.locator("input[type='checkbox']");
    await checkboxToSelect.click(); // Check the checkbox
    console.log(`Checkbox for row with product name '${productNameToSelect}' has been checked.`);

    //or select checkbox of the row which has product name as "Tablet" using nth index
    const rowIndexToSelect = 3; // Index of the row to select (0-based)
    const rowToSelectByIndex = await table.locator("tr").nth(rowIndexToSelect);
    const checkboxToSelectByIndex = await rowToSelectByIndex.locator("input[type='checkbox']");
    await checkboxToSelectByIndex.click(); // Check the checkbox
    console.log(`Checkbox for row with index '${rowIndexToSelect}' has been checked.`);

    //or select checkbox of the row which has product name as "Tablet" using nth index and print the product name of the selected row
    const rowIndexToSelect2 = 4;
    const rowToSelectByIndex2 = await table.locator("tr").nth(rowIndexToSelect2);
    const checkboxToSelectByIndex2 = await rowToSelectByIndex2.locator("input[type='checkbox']");
    await checkboxToSelectByIndex2.click();
    const productNameOfSelectedRow = await rowToSelectByIndex2.locator("td").nth(1).textContent(); // Get the product name of the selected row
    console.log(`Checkbox for row with index '${rowIndexToSelect2}' has been checked. Product name of the selected row: ${productNameOfSelectedRow}`);

    //select check box using filter function
    const productNameToSelect5 = "Wireless Earbuds";
    const rowToSelect5 = await table.locator("tr").filter({ hasText: productNameToSelect5 });
    const checkboxToSelect5 = await rowToSelect5.locator("input[type='checkbox']");
    await checkboxToSelect5.click();

    const productNameToSelect1="Smartphone";
    const rowToSelect1= await table.locator("tr").filter({hasText:productNameToSelect1});
    const checkboxToSelect1 = await rowToSelect1.locator("input[type='checkbox']");
    await checkboxToSelect1.click();


    //want to check if the checkbox is checked or not
    if (await checkboxToSelect5.isChecked()) {
      console.log(`Checkbox for row with product name '${productNameToSelect5}' has been checked: true`);
    } else {
      console.log(`Checkbox for row with product name '${productNameToSelect5}' has been checked: false`);
    }


    
  });
});

//select multiple checkboxes of the table using for loop and print the product name of the selected row 
   test("Verify select multiple product checkboxes", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/"); // Replace with the actual URL of the page containing the table
    const table = await page.locator("//table[@id='productTable']"); // Replace with the actual selector for the table
    const rows = await table.locator("tr").count();//numer of rows in the table
    
    //select multiple checkboxes of the table using foreach loop and based upon the Product name
    const productNamesToSelect = ["Laptop", "Tablet", "Smartphone"]; // Array of product names to select
    for(const productName of productNamesToSelect) {
    const spacificProductSelect = await table.locator("tr").filter({hasText:productName});
    const checkboxToSelect = await spacificProductSelect.locator("input[type='checkbox']");
    await checkboxToSelect.click();
    const productNameOfSelection = await spacificProductSelect.locator("td").nth(1).textContent(); // Get the product name of the selected row
    console.log(`Checkbox for row with product name '${productNameOfSelection}' has been checked.`);
    }
    });

    //select all table data using for loop and with pagination
    test.only("Verify select all table data", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/"); // Replace with the actual URL of the page containing the table
    const table = await page.locator("//table[@id='productTable']"); // Replace with the actual selector for the table
    const rows = await table.locator("tr").count();//numer of rows in the table
    const totalNumberOfPages = await page.locator("//ul[@id='pagination']/li").count(); // Get the total number of pages
    console.log(`Total number of pages: ${totalNumberOfPages}`);

    for (let pageIndex = 0; pageIndex < totalNumberOfPages; pageIndex++) {
              if(pageIndex>0){
      // Click on the pagination link for the current page
        const paginationLink = await page.locator("//ul[@id='pagination']/li").nth(pageIndex);
  
        await paginationLink.click();
              }
        for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
          const row = await table.locator("tr").nth(rowIndex);
          const tds= await row.locator("td");
            for(let j=0;j<await tds.count()-1;j++){
                const rowText = await tds.nth(j).textContent();
                console.log(`Table row ${rowIndex + 1} on page ${pageIndex + 1}, column ${j + 1}: ${rowText}`); // Print the row number and the text contents  
          }
    }

    }
    });