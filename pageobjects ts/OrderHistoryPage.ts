import { Page,Locator } from "@playwright/test";

export class OrderHistoryPage
{
page:Page;
rows:Locator;
orderTable:Locator;
orderIdDetails:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.rows=page.locator("tbody tr");
        this.orderTable=page.locator("tbody");
        this.orderIdDetails= page.locator(".col-text");

    }   
async searchOrderAndSelect(orderID:any)
{
    await this.orderTable.waitFor();
    for(let i=0; i<await this.rows.count(); ++i)
    {
        const rowOrderID= await this.rows.nth(i).locator("th").textContent();//this will get text from teh first column
        //above is locator chaining
        if(orderID.includes(rowOrderID)) //checking order 
            {
                await this.rows.nth(i).locator("button").first().click(); //click on view button
                break;
            }
    }
}
async getOrderID()
{
    return await this.orderIdDetails.textContent();
}
}
module.exports={OrderHistoryPage};