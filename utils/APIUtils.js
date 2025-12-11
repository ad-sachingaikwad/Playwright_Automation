const{expect}=require("@playwright/test");

class APIUtils{

    constructor(apiContext, loginPayload){
        this.apiContext=apiContext;
        this.loginPayload = loginPayload;
    }

    async getTokens(){
        const loginResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
     {
        data:this.loginPayload
    })
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson=await loginResponse.json();
    const token=await loginResponseJson.token;
    return token;
    }

    async createOrder(orderPayload){
        let response={};
        response.token = await this.getTokens();
        const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data:orderPayload,
                    headers:{
                              'Authorization':response.token,
                              'Content-Type':'application/json'
                            }
                })
                const orderResponseJson=await orderResponse.json();
                const orderID=await orderResponseJson.orders[0];
                response.orderID=orderID;
                console.log(orderID);
                return response;
    }
}

//To make the class globally visible to all use below code
module.exports={APIUtils};