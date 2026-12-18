const {test, expect}=require('@playwright/test');
const { promises } = require('node:dns');
test('dropwone check',async ({page})=>
    {
        const link=page.locator("[href*='documents-request']");
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        await page.locator("#username").fill("rahulshettyacademy");
        await page.locator("#password").fill("Learning@830$3mK2");
        const dropdown= page.locator("select.form-control");
        await dropdown.selectOption("consult");
        await page.locator(".checkmark").last().click();
        await page.locator("#okayBtn").click();
        console.log(await page.locator(".checkmark").last().isChecked());
        await expect(page.locator(".checkmark").last()).toBeChecked();
        await page.locator("#terms").click();
        await expect(page.locator("#terms")).toBeChecked();
        await page.locator("#terms").uncheck();
        expect(await page.locator("#terms").isChecked()).toBeFalsy();
        await expect(link).toHaveAttribute('class','blinkingText');
        //await page.pause();

    });

    test('child window handles', async ({page})=>
{
    //calendar azure git flow check
    //updating for git hub
    /*const context=await browser.newContext();
    const page=await context.newPage();*/
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");   
    const un=page.locator("#username");
    const link=page.locator("[href*='documents-request']");
    const context=page.context();
    const [newPage]=await Promise.all(
    [
    context.waitForEvent('page'),
    link.click()
    ]);
   
   const text=await newPage.locator(".im-para.red").textContent();   
   console.log(text);
   const array=text.split("@");
   const domain=array[1].split(" ")[0];
    console.log(domain);
    await un.fill(domain);
    console.log(await un.inputValue());
    await newPage.close();
    await page.pause();


});