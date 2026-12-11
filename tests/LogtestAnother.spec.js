const {test,expect}=require('@playwright/test');
test('@Web login in new locators', async ({page})=>
{
    const email="jaunelia@gmail.com";
    const productName='ZARA COAT 3';
    
    const mail= page.getByPlaceholder("email@example.com");
    const pswd= page.getByPlaceholder("enter your passsword");
    const login= page.getByRole("button",{name:"Login"});
    await page.goto("https://rahulshettyacademy.com/client");
    await mail.fill(email);
    await pswd.fill("Ishaq@123");
    
    await login.click();
    await page.locator(".card-body b").first().waitFor();
    const title=await page.locator(".card-body b").allTextContents();
    console.log(title);
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
    .getByRole("button",{name:"Add To Cart"}).click();
    
   //to find unique so we navigate from li tag to button
    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    await page.getByRole("button",{name: "Checkout"}).click();
    const date= page.locator(".input.ddl").first();
    await date.selectOption("04");
    const month= page.locator(".input.ddl").last();
    await month.selectOption("08");
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    const dropdown= page.locator(".ta-results");// this will return list of options
    await dropdown.waitFor();
    await page.getByRole("button",{name:" India"}).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
    const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);
    const ID=orderID.trim().split(" ")[1];
    console.log(ID);
    await page.getByRole("listitem").getByRole("button",{name:"ORDERS"}).click();
   // await page.getByText(ID).getByRole("button",{name:"View"}).click();
    await page.locator("tbody tr").filter({hasText:ID})
    .getByRole("button",{name:"View"}).click();
   /*
    const rows = await page.locator("tbody tr"); //this will highlight all the rows
    await page.locator("tbody").waitFor();
    for(let i=0; i<await rows.count(); ++i)
        {
            const rowOrderID= await rows.nth(i).locator("th").textContent();//this will get text from teh first column
            //above is locator chaining
            if(orderID.includes(rowOrderID)) //checking order 
            {
                await rows.nth(i).locator("button").first().click(); //click on view button
                break;
            }
        }*/
});