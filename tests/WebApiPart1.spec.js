const {test, expect, request} = require('@playwright/test');
const {APIUtils} = require('../Utils/APIUtils');

const loginPayload={userEmail: "jaunelia@gmail.com", userPassword: "Ishaq@123"};
const orderPayload={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let response;
test.beforeAll(async ()=>
{
    const apiContext=await request.newContext();
    const apiUtils=new APIUtils(apiContext,loginPayload);
    response = await apiUtils.createOrder(orderPayload);


});

//https://rahulshettyacademy.com/api/ecom/auth/login
//{userEmail: "jaunelia@gmail.com", userPassword: "Ishaq@123"};
test('@API login and get list of ele',async ({page})=>
{
   
    
   await page.addInitScript(value =>{
    window.localStorage.setItem('token',value);
  },response.token);  
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click(); //verifying order id in the table
     //this will highlight all the rows
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
        for(let i=0; i<await rows.count(); ++i)
        {
            const rowOrderID= await rows.nth(i).locator("th").textContent();//this will get text from teh first column
            //above is locator chaining
            if(response.orderID.includes(rowOrderID)) //checking order 
            {
                await rows.nth(i).locator("button").first().click(); //click on view button
                break;
            }
        }
    const orderIDDetails=await page.locator(".col-text").textContent();
    await page.pause();
    expect(response.orderID.includes(orderIDDetails)).toBeTruthy();

});