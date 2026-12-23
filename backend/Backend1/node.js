// Basic of Node js

// It is not a programing language, technology, framework ,library
// js runtime enviroment

//  js se backend nahi ban sakta hai
// kyuki js ke paas woh functionalities nahi hai jinse backend banta hai
// ryan dahl isne socha js se banckend banna chahiya
// Google chrome ka V8 engine ka  code open source hai and ryal dahl vs code mein chhedhaani kar raha hai
// kyuki chrone ka V8 engine bana hai c++ mein
//fir usse socha ki humein to js mein code karna hai


// hum js ka code likhege jo ki wrapper layer of js receive karegi and wo code v8 engine ka c++ module ka saath ek server create  krega 
// node js is a js runtime enveiroment



// npm init -> create package.json -> lekha jokha of the project

// const fs = require('fs');
// basic of file system operation
// writefile
// appendfile
// copyfile
// rename
//unlink(delete)

// writefile

// fs.writeFile("hey.txt","hey hello kaise ho",function(err){
//   if(err){
//     console.log(err);
//   }else{
//     console.log("work is done")
//   }
// });



// appendfile
// fs.appendFile("hey.txt","ma toh aacha hu",function(err){
//   if(err){
//     console.log(err);
//   }else{
//     console.log("work is done")
//   }
// });

//rename
// fs.rename("hey.txt","newFile.txt",function(err){
//   if(err){
//     console.log(err);
//   }else{
//     console.log("work is done")
//   }
// })

// copyfile
// fs.copyFile("newfile.txt","copy.txt" ,function(err){
//   if(err){
//     console.log(err);
//   }else{
//     console.log("work is done")
//   }
// })

// unlink mean delete
// fs.unlink("copy.txt",(err) => {
//   if(err){
//     console.log(err);
//   }else{
//     console.log("work is done");
//   }
// })




 // install npm package - npm i packageKaNaam
 // uninstall --> npm uninstall packageKaNamm
 //installing particular version --> npm i packageKaNaam@verison 

 //dependencies - aise package and package depandance
 //devdepandencies - aise package jo sirf devlopment mein kaam aayege par jab app ban jaayega aur upload ho jaayaga tab hum in package ko use nahi kar rahi honge


 // kai baar ap koi script chlaate ho and us scripting mein aap likha ho yeh command
 // npm start
 // npm run
 // npm run concurrent ?????








