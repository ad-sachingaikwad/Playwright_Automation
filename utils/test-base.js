const base = require('@playwright/test');

exports.customtest=base.test.extend({

    testDataForOrder:{
        username:"AutomationAP@aurionpro.com",
        password:"Password@123",
        productName:"ZARA COAT 3"
    }
})