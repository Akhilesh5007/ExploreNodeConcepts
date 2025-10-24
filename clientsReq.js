const http=require('http');
const myServer= http.createServer((req,resp)=>{
    console.log(req);
    console.log(req.url,req.headers);
    resp.write("<h1>Got Request from client machine</h1>");
    resp.end("Done!!");
});

myServer.listen(5100);
