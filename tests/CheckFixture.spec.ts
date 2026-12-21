import{test} from '../fixture/loginlogoutfixture' 

//use custom fixture to login
test('click product',async({loginpage,logout})=>{
await loginpage.waitForTimeout(3000);
await loginpage.locator("//button[@id='react-burger-menu-btn']").click();
await loginpage.waitForTimeout(2000);
//await logout.locator("//a[text()='Logout']").click();
await loginpage.waitForTimeout(5000);
});

//use custom fixture to login
test('Add to Cart demo', async({loginpage,logout}) =>{
await loginpage.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
await loginpage.locator("//span[@class='shopping_cart_badge']").click();
await loginpage.locator("//button[@id='react-burger-menu-btn']").click();
await loginpage.waitForTimeout(3000)
});

