const {test, expect}=require("@playwright/test");
const { pseudoRandomBytes } = require("crypto");

test('Browser Context-Validating Error login',async ({page})=>{

    const email="AutomationAP@aurionpro.com";
    const productName="Zara coat 3";
    const products=page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill("Password@123");
    await page.locator("[value='Login']").click();
    //await page.waitForLoadState('networkidle');
    //If above commented text is flakky then use below line of code
    //await page.locator(".card-bosy b").waitFor(); 
    /*Note : waitFor : wait only for one element. In above case it's returning 8 elements
    then it will fail. Below is the way to handle it */
    await page.locator(".card-body b").first().waitFor();
    const titles=await page.locator(".card-body b").allTextContents();
    console.log(titles);
    
    const count= await products.count();
    for(let i=0;i<count;++i){
       if(await products.nth(i).locator("b").textContent()===productName.toUpperCase())
       {
            //add logic to add to cart
            await products.nth(i).locator("text=' Add To Cart'").click();
            break;
       }
    }
    
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool=page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropDown = page.locator(".ta-results");
    await dropDown.waitFor();
    const optionsCount=await dropDown.locator("button").count();

    for(let i=0;i<optionsCount;++i)
    {
        const text=await dropDown.locator("button").nth(i).textContent();

        if(text===" India")
        {
            await dropDown.locator("button").nth(i).click();
            break;
        }
    }

    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");

    for(let i=0;i<await rows.count();++i)
    {
        const rowOrderId=rows.nth(i).locator("th").textContent();

        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
        }
    }

    const orderIdDetails=await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();
});


test('Verify Correct Order ID on Order page and click view button',async ({page})=>{

    const email="AutomationAP@aurionpro.com";
    const productName="Zara coat 3";
    const products=page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill("Password@123");
    await page.locator("[value='Login']").click();
    //await page.waitForLoadState('networkidle');
    //If above commented text is flakky then use below line of code
    //await page.locator(".card-bosy b").waitFor(); 
    /*Note : waitFor : wait only for one element. In above case it's returning 8 elements
    then it will fail. Below is the way to handle it */
    await page.locator(".card-body b").first().waitFor();
    const titles=await page.locator(".card-body b").allTextContents();
    console.log(titles);
    
    const count= await products.count();
    for(let i=0;i<count;++i){
       if(await products.nth(i).locator("b").textContent()===productName.toUpperCase())
       {
            //add logic to add to cart
            await products.nth(i).locator("text=' Add To Cart'").click();
            break;
       }
    }
    
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool=page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropDown = page.locator(".ta-results");
    await dropDown.waitFor();
    const optionsCount=await dropDown.locator("button").count();

    for(let i=0;i<optionsCount;++i)
    {
        const text=await dropDown.locator("button").nth(i).textContent();

        if(text===" India")
        {
            await dropDown.locator("button").nth(i).click();
            break;
        }
    }

    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("[routerlink*='myorders']").first().click();

    //await for order list to display
    await page.locator(".ng-star-inserted th[scope='row']").first().waitFor();
    const orderList=await page.locator(".ng-star-inserted th[scope='row']").allTextContents();
    for(let i=0;i<orderList;++i)
    {
      const order=await page.locator(".ng-star-inserted th[scope='row']").nth(i).textContent();
      if(order===orderId)
      {
        await page.locator(".ng-star-inserted th[scope='row'] ~ td button.btn.btn-primary").click();
        break;
      }
    }
    
    //await page.pause();
});
