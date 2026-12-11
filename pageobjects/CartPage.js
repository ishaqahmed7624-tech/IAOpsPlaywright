const {expect} = require('@playwright/test');
class CartPage
{
    constructor(page)
        {
            this.page=page;
            this.cart= page.locator("[routerlink*='cart']");
            this.cartProducts=page.locator("div li").first();
            this.productText=page.locator(".card-body b");
            this.orders =page.locator("button[routerlink*='myorders']");
            this.checkout =page.locator("text=Checkout");
        }

            
          /* async getCartPage()
           {
            await this.cart.click();
           }*/

           async verifyProductIsDisplayed(productName)
            {
                           
                await this.cartProducts.waitFor();
                const bool=await this.getProductLocator(productName).isVisible();
               await expect(bool).toBeTruthy();
            }

            async Checkout()
            {
                await this.checkout.click();
            }

            getProductLocator(productName)
            {
               return this.page.locator('h3:has-text("'+productName+'")');
            }
}
module.exports={CartPage};
