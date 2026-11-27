import {test,  request, expect } from "@playwright/test";




test('Verify Login Api',async ()=>{


// create Api request context

   let requestApi  = await request.newContext();

//send the request to Api

   let Response = await requestApi.post('https://hrcmbackend-production.up.railway.app/api/login',
    {
        
        data: {
                "email": "thirupathikodaganti7@gmail.com",
                "password": "ziyalt262019"
              }
    
    
    });

    
    let statusCode = Response.status();//200

    console.log("statusCode :"+statusCode);//200

    expect(statusCode).toBe(200);


    let responseBody = await Response.json();

    console.log("responseBody :",responseBody);//


    expect(responseBody.role).toBe("admin");
expect(responseBody.name).toBe("Admin");
expect(responseBody.client_id).toBe(1);















    
});










