//Module Import 
const express = require("express")
const app = express()
require("dotenv").config()
const connectToDB = require("./src/config/db")
const cookieParser = require("cookie-parser")
//Files import
const authRoute = require("./src/routes/auth")

//Rules
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use("/api/auth",authRoute)

//Function Callling
connectToDB()

app.get("/",(req,res)=>{
    res.send("Base Route");
})


module.exports = app;