const http= require('http');
http.createServer((req, resp)=>{
    resp.writeHead(200, {"content-type":"text/html"})
    if(req.url == '/')
        {
        resp.write(`
    <form action="/submit" method="post">
      <input type="text" placeholder="Name">
      <input type="text" placeholder="email">
      <button>Submit</button>
    </form>`);
    }
    else if(req.url == '/submit'){
        resp.write(<h1>Data Submitted !!</h1>);
    }


resp.end();
}).listen(5151);