const express = require("express");
const app = express();

const mongoose = require("mongoose");
const cookieparser= require("cookie-parser");
app.use("cookie-parser");

//require("dotenv").config();
const PORT = process.env.PORT || 4000;
app.use(express.json());
main()
.then((res)=>{
    console.log("connected");
})
.catch(err => console.log(err)
);

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Auth');

}


//route import and mount 
const user = require("./routes/user");
app.use("api/v1",user);



app.listen(PORT,()=>{
    console.log("app is listening to port",PORT);

})