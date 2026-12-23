const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');


// statie files woh file hoti ha jase css,js,image etc jo humare website ko design kr ne k li

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,"public")))

app.get('/',function(req,res){
  fs.readdir("./files",(err,files) => {   
    res.render("index",{files:files});  // isme index.ejs ko  jo  files folder ma ha woh bhej reha ha
  });
app.get('/files/:filename',function(req,res){
  fs.readFile(`./files/${req.params.filename}`,"utf-8", function(err,filedata){
    res.render('show',{filename: req.params.filename,filedata:filedata});
  })
 
  });
 
app.post('/create',function(req,res){
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details, (err) =>{
      res.redirect("/")
    });
  });


});
app.listen(3000);