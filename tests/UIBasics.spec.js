const {test, expect}=require("@playwright/test");
const { request } = require("http");

test('First playwright',async ({browser})=>{

    //browser - fixtures - Nothing but global variable
    //To make it playwrite fixture we need to enclosed brower
    // into curly braces either it'll consider it as string
    
    //playwright code
   
    //below line open fresh browser 
    const context=await browser.newContext();
    const page=await context.newPage();
    //To block any request
    page.route('**/*.css',route=>route.abort());

    //to block multiple extension file then use below code
    page.route('**/*.{jpeg,css,png}',route=>route.abort());
    const userName=page.locator('#username');
    const password=page.locator("[type='password']");
    const signIn=page.locator('#signInBtn');
    const cardTitle= page.locator(".card-body a");
    //On is listener
    //Below line of code is to log all the request that we can see under network tab.
    page.on('request',request=>console.log(request.url()));

    //Below code : Print response of network tab and it's status code
    page.on('response',response=>console.log(response.url(),response.status()));

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await userName.fill("learning");
    await password.fill("learning");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");

    //To clear the text
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).textContent());
    const allTitles=await cardTitle.allTextContents();
    console.log(allTitles);

});

test('Page fixture playwright',async ({page})=>{

    //browser - fixtures - Nothing but global variable
    //To make it playwrite fixture we need to enclosed brower
    // into curly braces either it'll consider it as string
    
    //playwright code 
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});

test('UI Controls',async({page})=>{

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName=page.locator('#username');
    const password=page.locator("[type='password']");
    const signIn=page.locator('#signInBtn');
    const dropDown=page.locator("select.form-control");
    const documentLink=page.locator("[href*='documents-request']");

    await dropDown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();

    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").last().isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingTexts");
    //await page.pause();

});

test('Child Window Handle',async({browser})=>{


    const context=await browser.newContext();
    const page=await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink=page.locator("[href*='documents-request']");
    //In below case only one tab is getting opened.
    /*But let's say if two tabs are getting opened then below is the code :
        const [newPage, newPage2] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ])
    */
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ])

    const text = await newPage.locator(".red").textContent();
    console.log(text);

    const arrayText=text.split("@");
    const domain=arrayText[1].split(" ")[0];
    console.log(domain);
    
    //Below lines switches back to parent page.
    await page.locator("#username").fill(domain);
    //textContent is used to fetch the text. 
    /* textContent drawback : It will print blank value. 
    If will not fetch the text which is entered dynamically
    or progrmatically.*/
    console.log(await page.locator("#username").textContent());

    //instead of textContent() we prefer using below line
    console.log(await page.locator("#username").inputValue());
});
/**
 * 
 * Below is the code to record and play
 * Syntax : npx playwright codegen URL_of the applcation which want  to test.
 * npx playwright codegen https://www.google.com/
 */