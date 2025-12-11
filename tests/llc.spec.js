const {test, expect} = require("@playwright/test");

test('Palywright special locator',async({page})=>{

    page.goto("https://rahulshettyacademy.com/angularpractice/");
    //as we know below element is checkbox or radio button
    // So instead of click we can also use check()
    await page.getByLabel("Check me out if you love IceCreams!").click();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Male");

    await page.getByPlaceholder("Password").fill("12345678");
    await page.getByRole("button",{name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name:'Shop'}).click();
    /* In Below line of code app-card css is returning list of element out off which
    I want to click on 'Add Cart' only Nokia */
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();
});