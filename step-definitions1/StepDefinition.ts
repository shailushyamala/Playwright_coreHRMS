import { After, Before, DataTable, Given, Then, When } from "@cucumber/cucumber";
import { Browser, firefox, Page } from "@playwright/test";

//global variable
 let browser: Browser;
let page: Page;


Before (async ()=>{

        //Launch the firefox browser
     
   browser = await firefox.launch({headless: false}); 

  //open the newTab/newPage in an firefox browser

  page = await browser.newPage();

});


/*
Given('open the firefox browser',async ()=>{


     //Launch the firefox browser
     
   browser = await firefox.launch({headless: false}); 

  //open the newTab/newPage in an firefox browser

  page = await browser.newPage();



});

*/
Given('navigate app url', async  ()=> {
 
     await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
});

When('enter the username {string}', async (username: string)=> {
  
await page.locator("[name='txtUserName']").fill(username);
});

When('enter the password {string}', async (password: string)=> {

await page.locator("[name='txtPassword']").fill(password);
});














/*
When('enter the username', async (dataTable: DataTable)=> {

//Read the data from datatable

let data = dataTable.hashes();

     let username: string  = data[0].username;//selenium

  console.log("username : "+username);//selenium

     await page.locator("[name='txtUserName']").fill(username);




});

When('enter the password', async (dataTable: DataTable)=> {

    //Read the data from datatable

let data = dataTable.hashes();

     let password: string  = data[0].password;//selenium

  console.log("password : "+password);//selenium

     await page.locator("[name='txtPassword']").fill(password);



});










When('enter the username', async (dataTable: DataTable)=> {

//Read the data from datatable

 let data: string[][] = dataTable.raw();

 //Get the username(selenium) from the first row and first column

     let  username: string = data[0][0];//selenium
    
     console.log("username : "+username);//selenium

     await page.locator("[name='txtUserName']").fill(username);

});

When('enter the password', async (dataTable: DataTable)=> {

    //Read the data from datatable

 let data: string[][] = dataTable.raw();

 //Get the password(selenium) from the first row and first column

     let  password: string = data[0][0];//selenium
    
     console.log("password : "+password);//selenium

     await page.locator("[name='txtPassword']").fill(password);
});






When('enter the username {string}', async (username: string)=> {
  
await page.locator("[name='txtUserName']").fill(username);
});

When('enter the password {string}', async (password: string)=> {

await page.locator("[name='txtPassword']").fill(password);
});


When('enter the username', async  ()=> {

    await page.locator("[name='txtUserName']").fill("selenium");
});

When('enter the password', async  ()=> {
await page.locator("[name='txtPassword']").fill("selenium");
});
*/

When('click on login', async  ()=> {

    await page.locator("[name='Submit']").click();
});

Then('verify welcomePage', async  ()=> {

    console.log("verify welcomePage");
});

/*
When('close the browser', async  ()=> {

    console.log("close the browser");
});

*/
After (async ()=>{

  await browser.close();

});
























































/*

import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import { Browser, firefox, Page } from "@playwright/test";

let page: Page;
let browser: Browser;


Given('open the firefox browser', async  ()=> {
      //open the firefox browser

browser = await firefox.launch({headless: false});

//Open the NewTab/newPage in firefox browser
 page  = await browser.newPage();
     
});

Given('navigate the application url', async  ()=> {
 //navigate the app url in current browser window
await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
});


/*
When('enter the username {string}', async (username:string) =>{

    await page.locator("[name='txtUserName']").fill(username);
});




When('enter the username',async  ()=> {
  
    await page.locator("[name='txtUserName']").fill("selenium");
});

When('enter the password', async  ()=> {
 await page.locator("[name='txtPassword']").fill("selenium");
});


When('enter the username {string}', async (username:string) =>{

    await page.locator("[name='txtUserName']").fill(username);
});

When('enter the password {string}', async (password:string) =>{
 
     await page.locator("[name='txtPassword']").fill(password);
});



When('enter the username', async (dataTable:DataTable) => {

//Read all data from datatable

 let data: string[][] = await dataTable.raw();

 let username:string =  data[0][0];//selenium

 console.log("Username : "+username);

 await page.locator("[name='txtUserName']").fill(username);



});

When('enter the password',async  (dataTable:DataTable)=> {

    //Read all data from datatable

 let data: string[][] = await dataTable.raw();

 let password:string =  data[0][0];//selenium

 console.log("Password : "+password);

 await page.locator("[name='txtPassword']").fill(password);

});


/*

When('enter the username', async (dataTable:DataTable) => {

//Read all the data from datatable

let data = await dataTable.hashes();

let username:string = await data[0]["username"];//selenium

 console.log("Username : "+username);

 await page.locator("[name='txtUserName']").fill(username);

});

When('enter the password',async  (dataTable:DataTable)=> {

//Read all the data from datatable

let data = await dataTable.hashes();

let password:string = await data[0]["password"];//selenium

 console.log("Password : "+password);

 await page.locator("[name='txtPassword']").fill(password);

});









When('click on login', async  ()=>{
 await page.locator("[name='Submit']").click();
});

Then('verify welcome page', async  ()=> {

    console.log("verify welcome page");
  
});

When('click on logout', async  ()=> {
   console.log("click on logout");
});




import { Given, Then, When } from "@cucumber/cucumber";
import { Browser, expect, firefox, Page } from "@playwright/test";

let page: Page;
let browser: Browser;




Given('open the firefox browser', async  ()=> {

    browser = await firefox.launch({headless: false});
    page  = await browser.newPage();
});

Given('navigate the app url', async  ()=> {
await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
});

/*
When('enter the username', async  ()=> {
await page.locator("[name='txtUserName']").fill("selenium");
});

When('enter the password', async  ()=> {
 await page.locator("[name='txtPassword']").fill("selenium");
});



When('enter the username {string}',async  (username: string) =>{
 
  await page.locator("[name='txtUserName']").fill(username);
});

When('enter the password {string}', async (password : string)=> {
 await page.locator("[name='txtPassword']").fill(password);
});

When('click on login', async  ()=> {
await page.locator("[name='Submit']").click();
});

Then('verify welcome page', async  ()=> {


let text: string | null = await page.locator("xpath=/html/body/div[3]/ul/li[1]").textContent();//Welcome selenium

console.log(text);

let exp: string="Welcome selenium";

expect(text).toBe(exp);


//console.log("verify welcome page");
});

When('close the browser', async  ()=> {
 console.log("close the browser");
});

*/