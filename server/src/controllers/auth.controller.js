const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")
require("dotenv").config()
const jwt = require("jsonwebtoken")
/**
 * @name registeruserController
 * @access public
 * @description register new user
 * 
 */

async function registeruserController(req, res) {

    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "please provide username, email and password"
        })
    }

    const isUserAlreadyExist = await userModel.findone({ $or: [{ username }, { email }] })

    if (isUserAlreadyExist) {
        if (isUserAlreadyExist.username) {
            return res.status(400).json({
                status: "failed",
                message: "Username already taken"
            })
        }
        return res.status(400).json({
            status: "Failed",
            message: "Account already exists with this email address or username"
        })
    }

    const hashed_password = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        hashed_password
    })

    // created the user 
    // sending cookies to the browser

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" })


    return res.cookie("token", token)
        .status(201).json({
            status: "Successfull",
            message: "User Created Successfully"
        })
}

/**
 * @name loginUserController
 * @description controller to let user login
 */

async function loginUserController(req, res) {

    const { email, password } = req.body

    const user = await userModel.findone({ email })

    if (!user) {
        return res.status(400).json({
            status: "failed",
            message: "invalid credentials"
        })
    }


    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        res.status(400).json({
            status: "failed",
            message: "Invalid Incredentials"
        })
    }

    console.log("User Logged in successfully")

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" })

    return res.cookie("token",token).status(200).json({
        status : "successful",
        message : "User Logged in" 
    })
}


module.exports = { registeruserController, loginUserController }