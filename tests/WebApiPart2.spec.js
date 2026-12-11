const {test,expect}=require('@playwright/test');
let webContext;
test.beforeAll(async({browser})=>
{
    const email="jaunelia@gmail.com";
    const context=await browser.newContext();
    const page=await context.newPage();
    const mail= page.locator("#userEmail");
    const pswd= page.locator("#userPassword");
    const login= page.locator("[value ='Login']");
    await page.goto("https://rahulshettyacademy.com/client");
    await mail.fill(email);
    await pswd.fill("Ishaq@123");
    await login.click();
    await page.locator(".card-body b").first().waitFor();
    await context.storageState({path:'state.json'}); //capturing the browser storage data
    webContext=await browser.newContext({storageState:'state.json'}); //injecting in to the browser to open
})

test('@API login and get list of ele',async ()=> //here we will not use fixture
//because we are calling this page dynamically
{
    const email="jaunelia@gmail.com";
    const productName='ZARA COAT 3';
    const page=await webContext.newPage();//accessing browser with injected context
    await page.goto("https://rahulshettyacademy.com/client");    
    const title=await page.locator(".card-body b").allTextContents();
    console.log(title);
    //ZARA COAT 3 product to be selected
    const products=page.locator(".card-body");
    const count=await products.count();
    for(let i=0; i<count; ++i)
    {//locating element from block to child
        if(await products.nth(i).locator("b").textContent()==productName)
        {
            // add product to cart
            await products.nth(i).locator("text=Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool=await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(bool).toBeTruthy();
    await page.locator("button[type=button]").last().click();
    const date= page.locator(".input.ddl").first();
    await date.selectOption("04");
    const month= page.locator(".input.ddl").last();
    await month.selectOption("08");
   // await page.locator("[xpath='1']").fill("1548");
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropdown= page.locator(".ta-results");// this will return list of options
    await dropdown.waitFor();
    const ddcount= await dropdown.locator("button").count();//this will return 3 ele
    for(let i =0; i< ddcount; ++i)
    {
       const text=await dropdown.locator("button").nth(i).textContent();
        if(text===" India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

        expect(page.locator(".user__name [type='text']").first()).toHaveText(email);//verifying entered email
        await page.locator(".action__submit").click();
        expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        console.log(orderID);

        await page.locator("button[routerlink*='myorders']").click(); //verifying order id in the table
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
        }
    


    //await page.pause();






});