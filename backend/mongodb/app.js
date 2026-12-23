const express = require('express');
const app = express();


const userModel = require('./usermodel')
app.get('/',(req,res) =>{
   res.send("hi");
});
app.get('/create',async (req,res) =>{
   let createuser = await userModel.create({
    name:"sita",
    email:"ibraj02@gmail.com",
    username:"Ibraj chetry"
   });
   res.send(createuser);
});

app.get('/update',async (req,res) =>{
    // userModel.findOneUpdate(findone,update,{new:true})

    let updataUser = await userModel.findOneAndUpdate({username:"Ibraj chetry"},{username: "Ibraj"},{new:true});
    res.send(updataUser);
   
});


app.get('/read',async (req,res) =>{
   let user = await userModel.find();    // to read all object 
  //  let user = await userModel.find({name:"sita"});
   res.send(user);
});
app.get('/delete',async (req,res) =>{
  //  let user = await userModel.find();     to read all object 
   let user = await userModel.findOneAndDelete({name:"sita"});
   res.send(user);
});


app.listen(3000);