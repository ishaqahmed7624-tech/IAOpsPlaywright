const base=require('@playwright/test');
const {APIUtils} =require('./APIUtils.js');
const {request} =require('@playwright/test');

const loginPayload={userEmail: "jaunelia@gmail.com", userPassword: "Ishaq@123"};
const orderPayload={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

//we are tweaking test with the customtest, hence utilized in the fixturesDemo.spec.js file
//this customtest we are exporting and the same will be catched in the above file
exports.customtest=base.test.extend(
{
authenticatedPage : async ({browser},use)=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    const mail= page.locator("#userEmail");
    const pswd= page.locator("#userPassword");
    const login= page.locator("[value ='Login']");
    await page.goto("https://rahulshettyacademy.com/client");
    await mail.fill("jaunelia@gmail.com");
    await pswd.fill("Ishaq@123");
    await login.click();
    await page.locator(".card-body b").first().waitFor();
    await use (page);
    //page wrapped in the use method will be returning back to the fixture
    //code written after use will execute after execution of the test
    await context.close(); //tear down
},
createOrder : async ({},use)=>
{

    const apiContext=await request.newContext();
    const apiUtils=new APIUtils(apiContext,loginPayload);
    const response = await apiUtils.createOrder(orderPayload);
    await use(response);
    await apiContext.dispose(); //tear down
},

//we can use fixtures for data driven also

testDataForOrder :{
    productName : 'Addidas Original'
}




});