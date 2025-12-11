const {test,expect,request} = require("@playwright/test");
const {APIUtils} = require('../utils/APIUtils');

const loginPayload={userEmail:"AutomationAP@aurionpro.com",userPassword:"Password@123"};
const orderPayload={orders:[{country:"India",productOrderedId:"68a961719320a140fe1ca57c"}]}
let response;
test.beforeAll(async()=>{
     const apiContext = await request.newContext();
     const apiUtils = new APIUtils(apiContext,loginPayload);
     response=await apiUtils.createOrder(orderPayload);
    
});


test('Browser Context-Validating Error login',async ({page})=>{

    //login API
    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    }, response.token);


    const email="AutomationAP@aurionpro.com";
    const productName="ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");

    for(let i=0;i<await rows.count();++i)
    {
        const rowOrderId=await rows.nth(i).locator("th").textContent();
        if(response.orderID.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
        }
    }

    const orderIdDetails=await page.locator(".col-text").textContent();
    expect(response.orderID.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();
});