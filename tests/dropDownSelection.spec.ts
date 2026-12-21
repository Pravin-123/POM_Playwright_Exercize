import{test,expect} from  '@playwright/test'

test('Verify drop down Selection', async({page}) =>{
await page.goto("https://www.testmuai.com/selenium-playground/input-form-demo/");
// select option by label:
await page.locator("//select[@name='country']").selectOption({label:'India'}); 
await expect(page.locator("//select[@name='country']")).toHaveValue('IN');
// select option by index:
await page.locator("//select[@name='country']").selectOption({index:10}); 
const countryValue = await page.locator("//select[@name='country']").inputValue();
console.log(`Selected country value: ${countryValue}`);
await page.waitForTimeout(3000);
// select option by value:
await page.locator("//select[@name='country']").selectOption({value:'IQ'});
await page.waitForTimeout(3000);

//get all drop down options and print them to the console
const options = await page.locator("//select[@name='country']/option").allTextContents(); 
console.log("All drop down options:");
for (const option of options) {
    console.log(option);
}

console.log("***********************************************************");
//or get all drop down options and print them to the console using for loop

for(let i=1;i<=options.length;i++){
    const optionText = await page.locator("//select[@name='country']/option["+ i +"]").textContent();
    console.log(`option ${i}: ${optionText}`);

}


//Verify dropdown options Requirement: Verify India, United States and Germany are available.
const options2 = await page.locator("//select[@name='country']/option").allTextContents(); 
expect(options2).toContain('India');
expect(options2).toContain('United States');
expect(options2).toContain('Germany');
console.log('All required countries are available');

});