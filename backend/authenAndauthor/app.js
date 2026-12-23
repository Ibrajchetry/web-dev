const cookieParser = require("cookie-parser");
const express = require('express');
const app = express();
const jwt = require('jsonwebtoken');
app.use(cookieParser());
app.get("/",(req,res) =>{
  var token = jwt.sign({ foo: 'bar' }, 'shhhhh');
  //{email stores krte ha}    shhhhh- yeh ek secret string hota ha yeh use kr encryption kr ta ha
  //aagr yeh secret mila toh woh sign up kr sakta ha
  res.cookie("token",token);
   res.send("done")
})
app.get("/read",(req,res) =>{
  let data = jwt.verify(req.cookies.token,'shhhhh');
  console.log(data);
   res.send("read")
})




app.listen(3000);

