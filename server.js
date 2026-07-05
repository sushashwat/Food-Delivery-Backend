const express = require('express');

const app = express();

require("dotenv").config();
// db
const mongoose = require ('mongoose');
// mongoose.connect("mongodb://localhost:27017/test") // local database 
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("DB connected");
})
.catch((err)=>{
    console.log(err, "err");
})

app.get('/', (req,res)=>{
    res.send("Root Route hits")
})

const PORT = 8080;

app.listen(PORT , ()=>{
    console.log(`Server is running on ${PORT}`)
})  