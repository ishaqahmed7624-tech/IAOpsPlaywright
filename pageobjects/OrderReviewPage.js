const {expect} = require('@playwright/test');
class OrderReviewPage
{
    constructor(page)
    {
        this.page=page;
        this.country=page.locator("[placeholder*='Country']");

        this.submit=page.locator(".action__submit");
        this.emailID=page.locator(".user__name [type='text']").first();
        this.dropdown=page.locator(".ta-results");
        this.orderConfirmation=page.locator(".hero-primary");
        this.orderID=page.locator(".em-spacer-1 .ng-star-inserted");
    }
    async searchCountryAndSelect(countryCode,countryName)
    {
       /* const date= page.locator(".input.ddl").first();
        await date.selectOption("04");
        const month= page.locator(".input.ddl").last();
        await month.selectOption("08");
        // await page.locator("[xpath='1']").fill("1548");*/
        await this.country.pressSequentially(countryCode);
        await this.dropdown.waitFor();
        const ddcount= await this.dropdown.locator("button").count();//this will return 3 ele
        for(let i =0; i< ddcount; ++i)
        {
            const text=await this.dropdown.locator("button").nth(i).textContent();
            if(text.trim()===countryName)
            {
            await this.dropdown.locator("button").nth(i).click();
            break;
            }
        }
    }
    async VerifyEmailId(username)
    {
       await expect(this.emailID).toHaveText(username);//verifying entered email
    }
    async SubmitandGetOrderID()
    {
        await this.submit.click();
        await expect(this.orderConfirmation).toHaveText(" Thankyou for the order. ");
        return await this.orderID.textContent();
    }
}
module.exports={OrderReviewPage};
  
    

        
      