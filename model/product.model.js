// db
const mongoose = require ('mongoose');
// mongoose.connect("mongodb://localhost:27017/test") // local database 
mongoose.connect("mongodb+srv://guptashashwat155_db_user:gJMJnx8tGFYxWob6@cluster0.r7psfhe.mongodb.net/")
.then(()=>{
    console.log("DB connected");
})
.catch((err)=>{
    console.log(err, "err");
})