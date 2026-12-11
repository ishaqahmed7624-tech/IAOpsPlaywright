const base=require('@playwright/test');

exports.customtest=base.test.extend(
    {
        testdatafororder:{
            username:"jaunelia@gmail.com",
            password:"Ishaq@123",
            productName:"ZARA COAT 3"
        }
    }
)
