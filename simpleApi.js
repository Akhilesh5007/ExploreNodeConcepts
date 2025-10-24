const data=[
    {name:"Akhilesh",age:26,Add:"Ugapur"},
    {name:"Ritesh ",age:37, Add:"Mumbai"},
    {name:" Neha ",age:23, Add:"Ugapur"},
    {name:"Poonam ",age:32, Add:"Ugapur"},
    {name:"Arti ",age:28, Add:"Mumbai"},
]                                                               //array of object

const http=require('http');
const { json } = require('stream/consumers');
const myport=5100;
http.createServer((req,resp)=>{
    resp.setHeader('Content-Type','application/json');
    resp.write(JSON.stringify(data));                           //JSON.stringify() is used to change in js formate {ex- "name":"Akhilesh"}
    resp.end("End with Response")
}).listen(myport)