const {test, expect}=require("@playwright/test");
let webContext;
test.beforeAll(async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill('AutomationAP@aurionpro.com');
    await page.locator('#userPassword').fill("Password@123");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext=await browser.newContext({storageState:'state.json'});
    
})

test('Browser Context-Validating Error login',async ()=>{

    const productName="Zara coat 3";
    const page=await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products=page.locator(".card-body");
    await page.locator(".card-body b").first().waitFor();
    const titles=await page.locator(".card-body b").allTextContents();
    console.log(titles);
});

test('Test 2',async()=>{
    const productName="Zara coat 3";
    const page=await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products=page.locator(".card-body");
    await page.locator(".card-body b").first().waitFor();
    const titles=await page.locator(".card-body b").allTextContents();
    console.log(titles);
})