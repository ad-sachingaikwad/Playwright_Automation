class CartPage{
    constructor(page){
        this.page=page;
        this.cartItems=page.locator("div li");
        this.checkoutButton=page.locator("text=Checkout");
        this.countryInput=page.locator("[placeholder*='Country']");
        this.countryDropdown=page.locator(".ta-results");
        this.options=this.countryDropdown.locator("button");
    }

    async verifyProductInCart(productName){
        await this.cartItems.first().waitFor();
        const bool=this.page.locator(`h3:has-text('${productName.toUpperCase()}')`).isVisible();
        return bool;
    }   

    async proceedToCheckout(){
        await this.checkoutButton.click();
    }   

    async selectCountry(countryName){
        await this.countryInput.pressSequentially("ind");
        await this.countryDropdown.waitFor();
            const optionsCount=await this.countryDropdown.locator("button").count();
        
            for(let i=0;i<optionsCount;++i)
            {
                const text=await this.countryDropdown.locator("button").nth(i).textContent();
        
                if(text===" India")
                {
                    await this.countryDropdown.locator("button").nth(i).click();
                    break;
                }
            }           
    }
}
module.exports={CartPage};