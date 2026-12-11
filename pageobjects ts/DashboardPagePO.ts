import {Page,Locator} from '@playwright/test';
export class DashboardPagePO
{
page:Page;
products:Locator;
productText:Locator;
cart:Locator;
orders:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.products=page.locator(".card-body");
        this.productText=page.locator(".card-body b");
        this.cart=page.locator("[routerlink*='cart']");
        this.orders=page.locator("button[routerlink*='myorders']");
    }

    async searchProductAddCart(productName:string)
    {
    const title=await this.productText.allTextContents();
    console.log(title);
    //ZARA COAT 3 product to be selected
    const count=await this.products.count();
    for(let i=0; i<count; ++i)
    {//locating element from block to child
        if(await this.products.nth(i).locator("b").textContent()===productName)
        {
            // add product to cart
            await this.products.nth(i).locator("text=Add To Cart").click();//check
            break;
        }
    }
    }

    async navigateToCart()
    {
        await this.cart.click();
    }
    async navigateToOrders()
    {
        await this.orders.click();
    }
}
module.exports={DashboardPagePO};