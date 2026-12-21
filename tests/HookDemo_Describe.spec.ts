import{test} from  '@playwright/test'

test.describe('homepage realted tets',()=>{

 test.describe.configure({ mode: 'serial' });
test('HomePage Test', async({page})=>{
console.log('This is Home page test');

})

test('HomePage Heading Test', async({page})=>{
console.log('This is Home page Heading test');

})

});

test.describe.skip('login related test case', ()=>{
test('Login page Test', async({page})=>{
console.log('This is Login page test');

})

test('Login page Title Test', async({page})=>{

console.log('This is Login page title test');

})

});
