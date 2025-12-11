const {test,expect,request} = require("@playwright/test");
const {APIUtils} = require('../utils/APIUtils');

const loginPayload={userEmail:"AutomationAP@aurionpro.com",userPassword:"Password@123"};
const orderPayload={orders:[{country:"India",productOrderedId:"68a961719320a140fe1ca57c"}]}
const fakePayloadOrders={data:[],message:"No Orders"}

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

    /**Previously the below line was
     * page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/691b57dc5008f6a909263d5e"
     * last section refer to user-id which will differ. So to make it generic we are using
     * astrick sign instead of user-id as shown below
     */
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>{

            //page.request - > means we are turning tomode to access API response
            const response=await page.request.fetch(route.request());
            //we have fetch the real response in above response variable
            //intercepting response = API response ->{Playwright fake response} -> browser -> render
            //route.fulfill job is to get the API response & give to browser
            let body=JSON.stringify(fakePayloadOrders);//JSON.stringify : Converting javascript object to JSON object
            route.fulfill(
                {
                    response, body,
                }
            )
        }
    )

    await page.locator("button[routerlink*='myorders']").click();
    //If it takes time to get the response from server then it will throw an exception
    //Below is the code to handle it
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());
    
    
});