const express = require("express");
const anyuser = require("./MOCK_DATA.json");
const fs=require("fs");
const { stringify } = require("querystring");
const app = express();
// MIDDLE WARE
app.use(express.urlencoded({extended:false}))
// app.use((req,res,next)=>{
//   console.log('hey this is middleware')
//   // next(); EITHER USE THIS OR RETURN
//   return res.json({status:'MIDDLE WARE DIDNT LET OTHER CODE EXECUTE'})
// })

// TWO TYPES OF RESPONSES:
// JSON -> for api , mobiles apps, AI assistants like alexa that cant read html
// HTML RESPONSE-> when  are sure your client is website alone
app.get("/api/users", (req, res) => {
  res.setHeader("X-Name","Aeman");
  return res.send(anyuser);
});
app.post("/api/users", (req, res) => {
  const body=req.body;
  // console.log(body)
  anyuser.push({...body, id: anyuser.length+1});
  fs.writeFile("./MOCK_DATA.json",JSON.stringify(anyuser),(err,data)=>{
    return res.status(201).json({"status":"success"})
  })

})

app
  .route("/api/users/:id")
  .get((req, res) => {
    const userId = Number(req.params.id);
    const user = anyuser.find((user) => user.id === userId);
    return res.send(user);
  })
  .delete((req, res) => {
    return res.json({ status: "pending" });
  })
  .patch((req, res) => {
    // TODO
    return res.json({ status: "pending" });
  });
app.get("/users", (req, res) => {
  const html = `<ul>
        ${anyuser.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>`;
  return res.send(html);
});

app.post("/users", (req, res) => {
  // TODO
  return res.json({ status: "pending" });
});

// app.get('/api/users/:id',(req,res)=>{
//     const userId=Number(req.params.id);
//     console.log(req.url,'is the urlllllll')
//     console.log(req.query.id,'is the pathhhhhhhhhhh')
//     const user = anyuser.find((user) => user.id === userId);
//     return res.send(user);
// })
//   console.log(req.url, "is the urlllllll");
//   console.log(req.query.id, "is the pathhhhhhhhhhh");
app.listen(3000, () => console.log("Server listening"));
