import express from "express";
import fs from "fs";
// import User500Data from '../UserData/DATA500User.json'; wrong synatx for json
// If you’re on Node 20.6 or later → use with
// If you’re on Node 18 or 20.0–20.5 → use assert
// import User500Data from '../UserData/DATA500User.json' assert { type: "json" };

import User500Data from "../UserData/DATA500User.json" with { type: "json" };
const PORT=3800;
const appServer = express();
appServer.use(express.urlencoded({extended:false})); 
//middlwware, urlencoded ->jab bhi form se data ayega, ye body me dalne ka kaam krega

appServer.get("/users",(req,resp)=>{
    const html=`<h3>Below one requested Data</h3>
    <ul>
    ${
        User500Data.map((item, indx)=>{
            return `<li>${item.first_name},  Gender:${item.gender}  </li>`}).join("")
    }
    </ul>`;

    resp.send(html);
});

// ----------------------------------Rest API-------------------------------------
appServer.get("/api/users",(req,resp)=>{
    return resp.json(User500Data);
});

appServer.post("/api/users",(req,resp)=>{
    const bodydata=req.body; //jo bhi frontend se data bheja jata hai wo .body se milta hai.
    User500Data.push({id: (User500Data.length + 1), ...bodydata }); //manually set id and then insrt into  user500data, it ADD LOCALLY
    fs.writeFile('../UserData/DATA500User.json',JSON.stringify(User500Data),(err,data)=>{
        return resp.json({status:"Success"})
    })
})
// -------------------------------------------------------------------------------
// GET /api/user/1   means get the user with id 1
// GET /api/user/2   means get the user with id 2
//   here we need to get, dynamic route data
// Dynamic Path parameter -> /api/user/:id        :id->dynamic variable
// we will acces it using -> req.params.id
// appServer.get("/api/users/:id",(req,resp)=>{
//     const uid=Number(req.params.id); //bydefult string
//     const userdetails = User500Data.find((each_id_in_array)=>each_id_in_array.id == uid) //
//     return resp.json(userdetails);
// })


appServer.route("/api/users/:id")
.get((req,resp)=>{               //agr defined route pr get req aya to .get()execute hoga
    console.log('get called');
    const uid=Number(req.params.id); //bydefult string
    const userdetails = User500Data.find((each_id_in_array)=>each_id_in_array.id == uid) //
    return resp.json(userdetails);
}) 
.post((req,resp)=>{                  //agr defined route pr post req aya to .put()execute hoga
    console.log("post called");
})
.patch((req,resp)=>{                  //agr defined route pr patch req aya to .put()execute hoga

})


.delete((req,resp)=>{               //agr defined route pr delete req aya to .delete()execute hoga
    console.log('get called');
    const uid = Number(req.params.id); //bydefult string
    const userdetails = User500Data.find((each_id_in_array)=>each_id_in_array.id == uid) //

}) 

appServer.listen(PORT,()=>console.log(`Server Started on PORT : ${PORT} !!`));