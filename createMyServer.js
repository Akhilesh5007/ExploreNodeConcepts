const http= require('http');
const myport=4800;
http.createServer((req,resp)=>{
    resp.write('1 Here we can write any data, if we want to show in browser as a server response');
    resp.write("<h1>We can also write in HTML Tag</h1>");
    resp.end('2 This is mandatory to close response with end()');
}).listen(myport);