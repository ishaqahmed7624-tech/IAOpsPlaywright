const {test,expect,request}=require('@playwright/test');
test("checking with API",async ({page})=>
{
    const logInData={userEmail:"jaunelia@gmail.com",    userPassword:"Ishaq@123"};
    const apiCont=await request.newContext();
    const logRespo= await apiCont.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data: logInData})
    const logRespoJSON=await logRespo.json();
    const token=logRespoJSON.token;

    console.log("json format response ----" +JSON.stringify(logRespoJSON));
    console.log("*****************");
    console.log("message is --: "+ logRespoJSON.message);
    console.log(token);

    await page.addInitScript(value=>(window.localStorage.setItem('token',value)),token)
    await page.goto("https://rahulshettyacademy.com/client");
    console.log(logRespo.status());
    
})