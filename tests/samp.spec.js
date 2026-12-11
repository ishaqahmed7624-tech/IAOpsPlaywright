 const {test, expect}=require('@playwright/test');
const { only } = require('node:test');
 
 test('with browser context first pw ia test',async ({browser})=>
  {
        //in this case cookies and plugins are there to inject so we need to write
        //chrome-plugins/ cookies
        const context=await browser.newContext();
        const page=await context.newPage();
        const userrName= page.locator('#username');
        const passWord= page.locator("[type='password']");
        const signInBtnn=page.locator("#signInBtn");
        const cardTitles=page.locator(".card-body a");
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        console.log(await page.title());
        await userrName.fill("rahulshettyacademy");
        await passWord.fill("ishaq@123");
        await signInBtnn.click();
        console.log(await page.locator("[style*='block']").textContent());
        await expect(page.locator("[style*='block']")).toContainText('Incorrect');
        await passWord.fill("");
        await passWord.fill("Learning@830$3mK2");
        await signInBtnn.click();
        console.log(await cardTitles.first().textContent()); //print first element if group of elements are found
        console.log(await cardTitles.nth(1).textContent());    
        const allTitles= await cardTitles.allTextContents();//this will give list of elements
        console.log(allTitles);//here we ar printing the array


});            

test ('with page fixture, first pw ia test',async ({page})=>
 
 {
        //chrome-plugins/ cookies    
        //const context=await browser.newContext();
        //const page=await context.newPage();
        //above steps are not required because page fixture assume above steps by default
        await page.goto("https://www.google.com/");
        console.log(await page.title());
        
        await expect(page).toHaveTitle("Google");

});