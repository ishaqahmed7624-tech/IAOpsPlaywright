//const {test, expect}=require('@playwright/test');
import{test,expect} from '@playwright/test';
import {customTest} from '../Utils_ts/test-base';
import {POManager} from '../pageobjects ts/POManager';
import { LoginPagePO } from '../pageobjects ts/LoginPagePO';

const { text } = require('node:stream/consumers');
//const {POManager}=require("../pageobjects/POManager");
//const {customtest} = require('../Utils/test-base');
const dataset=JSON.parse(JSON.stringify(require("../Utils/placeorderTestData.json")));

for(const data of dataset)
{
test(`login and get list of ele for ${data.productName}`,async ({page})=>
{
    const poManager=new POManager(page);
   /* const username="jaunelia@gmail.com";
    const password="Ishaq@123";
    const productName='ZARA COAT 3';*/
     const loginpagePO = new LoginPagePO(page);
   
    //const loginpagePO = poManager.getLoginPage();
    await loginpagePO.goTo();
    await loginpagePO.validLogin(data.username,data.password);
    const dashboardpage=poManager.getDashboardPage();
    await dashboardpage.searchProductAddCart(data.productName);
    await dashboardpage.navigateToCart();

    const cartPage=poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const orderReviewPage=poManager.getOrderReviewPage();
    await orderReviewPage.searchCountryAndSelect("ind", "India");
    let orderID:any
    orderID=await orderReviewPage.SubmitandGetOrderID();
    console.log(orderID);
    await dashboardpage.navigateToOrders();
    const orderHistoryPage=poManager.getOrderHistoryPage();
    await orderHistoryPage.searchOrderAndSelect(orderID);
    expect(orderID.includes(await orderHistoryPage.getOrderID())).toBeTruthy();
});
}

customTest(` test by fixture`, async ({page,testdatafororder})=>
{
    const poManager=new POManager(page);
    const loginpagePO = poManager.getLoginPage();
    await loginpagePO.goTo();
    await loginpagePO.validLogin(testdatafororder.username,testdatafororder.password);
    const dashboardpage=poManager.getDashboardPage();
    await dashboardpage.searchProductAddCart(testdatafororder.productName);
    await dashboardpage.navigateToCart();

    const cartPage=poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(testdatafororder.productName);
    await cartPage.Checkout();   
})