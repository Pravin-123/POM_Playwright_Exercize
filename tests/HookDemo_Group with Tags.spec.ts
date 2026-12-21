 import{test} from  '@playwright/test'


test('Verify homepage realted tets @smoke', async({page})=>{
console.log('This is Home page test');

})

test('HomePage Heading Test @sanity', async({page})=>{
console.log('This is Home page Heading test');

})


test.describe('login related test case @sanity', ()=>{
test('Login page Test', async({page})=>{
console.log('This is Login page test');

})

test('Login page Title Test @smoke', async({page})=>{

console.log('This is Login page title test');

})

});
