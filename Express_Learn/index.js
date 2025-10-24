// const express= require('express');
// "type": "module", to use import and export
import express from 'express';
import about from '../MultipePages/about.js';
const appServer=express();
appServer.listen(5151);
// console.log(appServer);

appServer.get("/",(req, resp)=>{  //arg1: path, arg2: what action to be perform on givenpath, arg3:next its optional use for middleware;
  resp.send("<h1> client Receive whetevr writeen here as Response, using send() Method </h1>");
});  

appServer.get("/About",(req,resp)=>{
    resp.send(about());
});

appServer.get("/home",(req,resp)=>{

    
})
// ek path ke liye keval ek hi send()method use krskte hai.
// agr 2 same path diya gya rhega to overide nhi hoga phla wala hi execute hoga.    