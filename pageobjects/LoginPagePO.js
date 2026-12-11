class LoginPagePO
{
    constructor(page)
    {
        this.page=page;
        this.userName=page.locator("#userEmail");
        this.passWord=page.locator("#userPassword");
        this.signInbutton=page.locator("[value ='Login']");
    }

    async validLogin(username,password)
    {
        await this.userName.fill(username);
        await this.passWord.fill(password);
        await this.signInbutton.click();
        await this.page.locator(".card-body b").first().waitFor();
    }
    async goTo()
    {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }


}
module.exports={LoginPagePO};