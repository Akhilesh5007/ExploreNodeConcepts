const http= require('http');
const userForm=require('./1_userForm');
const submitForm=require('./2_submitForm');
http.createServer((req,resp)=>{
    resp.writeHead(200,{"content-type":"text/html"});
    if(req.url=='/')
    {
        userForm(resp);
    }
    else if(req.url == "/submit"){
        submitForm(resp);
    }
    resp.end()
}).listen(5151)