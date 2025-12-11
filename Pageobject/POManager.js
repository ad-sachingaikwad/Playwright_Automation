const {LoginPage}=require('./LoginPage');
const {DashboardPage}=require('./DashboardPage');
const {CartPage}=require('./CartPage');
const {ThankyouPage}=require('./ThankyouPage');

class POManager{

    constructor(page){
        this.page=page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.thankyouPage=new ThankyouPage(this.page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }

    getCartPage(){
        return this.cartPage;
    }

    getThankyouPage(){
        return this.thankyouPage;
    }
}
module.exports={POManager};