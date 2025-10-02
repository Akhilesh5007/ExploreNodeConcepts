function userForm(resp){
        // resp.writeHead(200,{"content-type":"text/html"});
        resp.write(`
             <form action="/submit" method="post">
          <input type="text" placeholder="Name">
          <input type="text" placeholder="email">
          <button>Submit</button>
        </form>
        `)
}
module.exports = userForm;