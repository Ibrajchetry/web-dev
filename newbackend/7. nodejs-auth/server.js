require("dotenv").config();

const express = require('express');
 const connectTODB = require('./database/db');
 const authRoutes = require("./routes/authRoutes");
 const authhome = require("./routes/home-routes");
 const authadmin = require("./routes/admin-routes");

 connectTODB();
const app =express();
const PORT = process.env.PORT || 3000;
//middleware
app.use(express.json());
app.use('/api/auth',authRoutes);
app.use('/api/auth',authhome);
app.use('/api/auth',authadmin);


app.listen(PORT,() =>{
  console.log(`server is listening to PORT ${PORT}`);
});