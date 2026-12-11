class APIUtils
{

    constructor(apiContext, loginPayload)
    {
       this.apiContext=apiContext; 
       this.loginPayload=loginPayload;
    } 
    async getToken(loginPayload)
    {
         const loginResposne=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:this.loginPayload
        })
        const loginResponseJson=await loginResposne.json();
        // console.log("it is loginresponsejson"+loginResponseJson);
       const token= loginResponseJson.token;
        console.log(token);
        return token;
    }

    async createOrder(orderPayload)
    {  
         let response={};
    response.token=await this.getToken();
         const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {   
                data:orderPayload,
                headers:{
                            'Authorization': response.token,
                            'Content-Type' : 'application/json'
                        },
            })
            const orderResponseJson=await orderResponse.json();
            const orderID= orderResponseJson.orders[0];
            console.log(orderID);
            response.orderID=orderID;
            return response; //response object will hold orderid and token
        
    }
}
module.exports={APIUtils};