const http=require('http')
const fileSystem=require('fs')
const myport=5100;
// console.log('My file is -> ',fileSystem);
const myserver=http.createServer((req,resp)=>{
    fileSystem.readFile('serverResponse.html', 'utf-8',(err,data)=>{
        console.log('My file data is -> ',data,err);
        if(err){
            resp.writeHead(500,{"content-type": "text/plain"},)
            resp.write('Some Internal Error');
            resp.end('Resp end with error');
            return;
        }
        else{
            resp.writeHead(200,{"content-type": "text/html"});
            resp.write(data);
            resp.end();
        }
    })
})
myserver.listen(myport);

// ..........................................................................................................
// const http = require('http');
// const fs = require('fs');
// const path = require('path');

// const myport = 5100;

// const myserver = http.createServer((req, resp) => {
//     const filePath = path.join(__dirname, 'serverResponse.html'); // same folder

//     fs.readFile(filePath, 'utf-8', (err, data) => {
//         if (err) {
//             console.error(err);
//             resp.writeHead(500, { "Content-Type": "text/plain" });
//             resp.end('Some Internal Error');
//             return;
//         }

//         resp.writeHead(200, { "Content-Type": "text/html" });
//         resp.end(data); // send HTML only
//     });
// });

// myserver.listen(myport, () => {
//     console.log(`Server running at http://localhost:${myport}`);
// });
