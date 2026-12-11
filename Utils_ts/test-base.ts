import{test as basetest} from '@playwright/test';
interface TestDataForOrder{
    username:string;
    password:string;
    productName:string;
};

export const customTest=basetest.extend<{testdatafororder:TestDataForOrder}>(
    {
        testdatafororder:{
            username:"jaunelia@gmail.com",
            password:"Ishaq@123",
            productName:"ZARA COAT 3"
        }
    }
)
