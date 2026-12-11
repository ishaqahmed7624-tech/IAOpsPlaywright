const {test,expect} = require('@playwright/test');
test("@Web Playwright special locator",async ({page})=>
{   
    const slowExpect=expect.configure({timeout:9000});
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("Ishaq@123");
    await page.getByRole("button",{name:"Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    console.log(await page.getByText("Success! The Form has been submitted successfully!.").isDisabled());
    await page.getByRole("link",{name:"Shop"}).click();
    await expect(page.locator(".my-4").first()).toHaveText("Shop");
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();
   


});