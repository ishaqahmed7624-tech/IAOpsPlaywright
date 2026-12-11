const Module = require("node:module");
const { DashboardPagePO } = require("./DashboardPagePO");
const {LoginPagePO}= require("./LoginPagePO");
const { CartPage } = require("./CartPage");
const { OrderHistoryPage } = require("./OrderHistoryPage");
const { OrderReviewPage } = require("./OrderReviewPage");
class POManager
{
    constructor(page)
    {
        this.page=page;
        this.loginpagePO = new LoginPagePO(page);//check this.page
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