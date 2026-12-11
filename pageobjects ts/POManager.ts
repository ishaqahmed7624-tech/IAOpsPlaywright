const Module = require("node:module");

import {LoginPagePO} from './LoginPagePO';
import {CartPage} from './CartPage';
import {DashboardPagePO} from './DashboardPagePO';
import {OrderHistoryPage} from './OrderHistoryPage';
import {OrderReviewPage} from './OrderReviewPage';
import{Page} from '@playwright/test';

export class POManager
{
   // loginpagePO:LoginPagePO;
    dashboardpage:DashboardPagePO;
    cartPage:CartPage;
    orderHistoryPage:OrderHistoryPage;
    orderReviewPage:OrderReviewPage;
    page:Page;

    constructor(page:Page )
    {
        this.page=page;
       // this.loginpagePO = new LoginPagePO(page);//check this.page
        this.dashboardpage=new DashboardPagePO(page);
        this.cartPage=new CartPage(page);
        this.orderHistoryPage=new OrderHistoryPage(page);
        this.orderReviewPage=new OrderReviewPage(page);
    }
    getLoginPage()
    {
       return this.loginpagePO;
    }
    getDashboardPage()
    {
       return this.dashboardpage;
    }
    getCartPage()
    {
        return this.cartPage;
    }
    getOrderHistoryPage()
    {
        return this.orderHistoryPage;
    }
    getOrderReviewPage()
    {
        return this.orderReviewPage;
    }
}
module.exports={POManager};