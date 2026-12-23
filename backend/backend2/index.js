const express = require('express');
const { setPriority } = require('os');
const app = express();
const path = require("path");

// setting up parser for form
app.use(express.json()); // 👈 () added
app.use(express.urlencoded({ extended: true })); 

// setting up ejs for ejs page

//install ejs from npm
//  npm  i ejs

// set ejs as veiw engine
app.set('view engine', 'ejs'); // ejs page ko render kr ne ka liya

// setting up public static files

app.use(express.static(path.join(__dirname, 'public')));   // is se public static files ko use kr sakte ha

// Dynamic routing

// hum log kai bar kuchh route dekhte hai usmein sirf ek hi hissa change hota hai 
// Example
// /author/jgjggggjggg
// /author/qwreeterryry
// /author/zczxczvxvxcvx
// sab k liya hum ek ek route nahi bana te ha us k liya dynamic route use hota ha

// step
//sabse pahle brower par jaao
//url likhiye apna jo aapko chaiye and enter dabaaiye
// ab us url route ko create kariya

//ab usi url ko agar dynamic banana ha toh use ma : use kro


app.get("/", function (req, res) {
  res.render("index.ejs");
});


//ab usi url ko agar dynamic banana ha toh use ma : use kro
app.get("/profile/:username", function (req, res) {
  let username =req.params.username     // username(dynamic route) ko acess kr ne k liya
  res.send(`kiya chal raha ha ${username}`);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
