const {expect}=require('@playwright/test');
const {customtest} = require("../Utils/fixture.js");
//above customtest we are accuring from the fixture.js file
//we are running custom fixtures test was extended as customtest in the fixtures file
customtest("fixture test demo",async ({authenticatedPage,createOrder, testDataForOrder})=>
{

//authenticatedPage.goto("");
//page we are returned in teh fixture.js file we can directly use by the fixture name
//authenticatedPage.goto(""); is nothing but page.goto();
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible();
    console.log(testDataForOrder.productName);
});
//first fixture block code will execute then only control wll gets into the customtest block