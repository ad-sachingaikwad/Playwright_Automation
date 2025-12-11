class DashboardPage{

    constructor(page){
        this.page=page;
        this.products=page.locator(".card-body");
        this.productTitles=page.locator(".card-body b");
        this.cartButton=page.locator("[routerlink*='cart']");
    } 

    async searchProductAddCart(productName){

         await this.productTitles.first().waitFor();
            const titles=await this.productTitles.allTextContents();
            console.log(titles);
            
            const count= await this.products.count();
            for(let i=0;i<count;++i){
               if(await this.products.nth(i).locator("b").textContent()===productName.toUpperCase())
               {
                    //add logic to add to cart
                    await this.products.nth(i).locator("text=' Add To Cart'").click();
                    break;
               }
            }
    }

    async navigateToCart(){
        await this.cartButton.click();
    }
}
module.exports={DashboardPage};