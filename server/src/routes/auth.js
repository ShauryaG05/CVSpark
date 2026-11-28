const express = require("express")
const jwt = require("jsonwebtoken")
const route = express.Router() 

const authController = require("../controllers/auth.controller")

/**
 * @name login Api
 * @description hitting this api will let you log in :)
 * @access public
 */
route.post("/login", authController.loginUserController )


/**
 * @name register Api 
 * @description hitting this api will let you a user for this project :)
 * @access public
 */
route.post("/register",authController.registeruserController)

route.post("/forgott",(req,res)=>{
    
})

route.get("/logout",(req,res)=>{
    console.log("Processing Logout")
})

module.exports = route;