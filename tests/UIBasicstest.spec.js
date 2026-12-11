const {test,expect} = require('@playwright/test');


test('@Web screenshot playwright test', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:'partial.png'}); 
    await page.locator("#show-textbox").click();
    await page.screenshot({path: 'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeVisible();

});

test(" visual testing",async ({page})=>
{
    await page.goto("https://www.google.com");
    expect(await page.screenshot()).toMatchSnapshot('landingg.png');
});

