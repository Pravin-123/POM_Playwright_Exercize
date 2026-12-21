import{test,expect} from  '@playwright/test'

test('Verify drop down Selection', async({page}) =>{


await page.goto("https://www.testmuai.com/selenium-playground/table-sort-search-demo/");
await page.waitForTimeout(3000);
const allCloumn = await page.locator("//table[@id='example']/thead/tr/th");
const allColumnSize = await allCloumn.count();
console.log("all column size: ", allColumnSize);

//Find the emp name whose age less than 35

const allRow = await page.locator("//table[@id='example']/tbody/tr");
const allRowSize = await allRow.count();
console.log("all row size: ", allRowSize);
const name = await page.locator("//table[@id='example']/tbody/tr[td[4]<35]/td[1]").allTextContents();
for(const empName of name){
    console.log(empName);
}
console.log("****************************//Find the emp name whose age less than 35 ***************************************************");

for(let i=1;i<allRowSize;i++){
    
   const firstRowEmpData = await page.locator("//table[@id='example']/tbody/tr["+i+"]/td[1]").textContent();
   //convert String to number
   
      const firstRowEmpDataAge = await page.locator("//table[@id='example']/tbody/tr["+i+"]/td[4]").textContent();
      let convertedAge = Number(firstRowEmpDataAge);
      if(convertedAge<35){
  console.log(firstRowEmpData);
      }



}




});
