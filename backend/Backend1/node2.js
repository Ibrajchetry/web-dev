// Express.js Framework
// Express js ek npm package hai
// Express js ek framework ha framework 
// manage everything from receiving the and givving the reponse

const express = require('express')
const app = express()
// jo express js kr sakta ha woh app ma ha
// use  this app you create some thing
 
//  ROUTE

// app.get(Router,requestHandler)   requestHandler ek function ho ta ha
// app.get("/", function(req,res){
//     res.send("champion mera anuuj");
// });
// app.get("/profile", function(req,res){
//     res.send("champion mera couchhhhhhh");
// });
// app.listen(3001);

// Route batata hai ki kaun-sa URL hit hone par kaun-sa function run hoga
// domain ko xork jo vi hota ha  u se route k ha te ha
// Example - sheriyans.com/profile     yeh ha /profile route ha


// instanst change display kr ne k liya nodemon install kiya





// middleware

// jab bhi server request accept karta ha hai wahi  se route ke beech pahuchne tak agar aap us request ko beech me roktw ho and kush perform karte ho, to ye element middleware kehlaate hai

// Middleware wo function hota hai jo request ko route tak pahunchne se pehle check / modify karta hai


// app.use(function(req,res,next){
//   console.log("middleware chala")           // middleware function
//   next();
// });
// app.get("/", function(req,res){
//     res.send("champion mera anuuj");
// });
// app.get("/profile", function(req,res){
//     res.send("champion mera couchhhhhhh");
// });
// app.get("/about", function(req,res,next){
//     return next( new Error("not implement"))
// });
// app.use((err, req, res, next) => {           // error handling
//   console.error(err.stack)
//   res.status(500).send('Something broke!')          
// })

// app.listen(3001);