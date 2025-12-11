const {test,expect}=require('@playwright/test');

test("UI basics Test",async({browser})=>
{
    const context=await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://portal.qat.anddone.com/#/login");
    await expect(page).toHaveTitle("Merchant Portal");
    const userName=page.locator("//input[@formcontrolname='userName']");
    await userName.fill("TestAutoAndDone2");
    const password=page.locator("//input[@formcontrolname='password']");
    await password.fill("TestAutoAndDone2@1");
    const signIn=page.locator("//span[contains(text(),'Login')]");
    await signIn.click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveTitle("Merchant Portal");
    
})