//Module Import 
const express = require("express")
const app = express()
require("dotenv").config()
const connectToDB = require("./src/config/db")
const cookieParser = require("cookie-parser")
const cors = require("cors")

//Files import
const authRoute = require("./src/routes/auth")

//Rules
app.use((req, res, next) => {
    const allowedOrigin = process.env.CLIENT_URL || req.headers.origin;
    if (allowedOrigin) {
        res.header("Access-Control-Allow-Origin", allowedOrigin);
        res.header("Access-Control-Allow-Credentials", "true");
    }
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type,Authorization");
    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }
    next();
});
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use("/api/auth",authRoute)

app.use(cors({
    origin:`process.env.frontend_uri` || "http://localhost:5173/",
    credentials:true
}))

//Function Callling
connectToDB()

app.get("/",(req,res)=>{
    res.send("Base Route");
})


module.exports = app;