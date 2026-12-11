const express = require("express")
const jwt = require("jsonwebtoken")
const route = express.Router()
const authController = require("../controllers/auth.controller")
const authUser = require("../middleware/auth.middleware")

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


/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie
 * @access public
 */
route.get("/logout",authController.logoutuserController)


/**
 * @route GET /api/auth/getme
 * @description get the infomation about the user asking for details
 * @access private
 */

route.get("/getme",authUser,authController.getMeController)

module.exports = route;