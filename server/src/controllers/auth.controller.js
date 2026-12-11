const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")
require("dotenv").config()
const jwt = require("jsonwebtoken")
const cookieParser = require("cookie-parser")
const blacklistTokenModel = require("../models/blacklist.model")
const mongoose = require("mongoose")
/**
 * @name registeruserController
 * @access public
 * @description register new user
 * 
 */

async function registeruserController(req, res) {

    const { username, email, password, target_role } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "please provide username, email and password"
        })
    }

    const isUserAlreadyExist = await userModel.findOne({ $or: [{ username }, { email }] })

    if (isUserAlreadyExist) {
        if (isUserAlreadyExist.username === username) {
            return res.status(400).json({
                status: "Failed",
                message: "Username already taken"
            })
        }
        return res.status(400).json({
            status: "Failed",
            message: "Account already exists with this email address"
        })
    }
    const hashed_password = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hashed_password,
        target_role
    })

    // created the user 
    // sending cookies to the browser

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" })


    return res.cookie("token", token)
        .status(201).json({
            status: "success",
            message: "User Created Successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,

            }
        })
}

/**
 * @name loginUserController
 * @description controller to let user login
 */

async function loginUserController(req, res) {

    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            status: "failed",
            message: "please provide email and password"
        })
    }

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            status: "failed",
            message: "invalid credentials"
        })
    }


    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        return res.status(400).json({
            status: "failed",
            message: "Invalid Incredentials"
        })
    }

    console.log("User Logged in successfully")

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" })

    return res.cookie("token", token).status(200).json({
        status: "successful",
        message: "User Logged in",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,

        }
    })
}

async function logoutuserController(req, res) {

    const token = req.cookies?.token

    if (token) {
        await blacklistTokenModel.create({ token })
    }

    return res.clearCookie("token").status(200).json({
        status: "success",
        message: "user logged out successfully"
    })
}

/**
 * 
 * @name getMeController
 * @description provides the information about the logged in user to the system 
 * @access private
 */

async function getMeController(req, res) {

    const user = await userModel.findById(req.user.id)

    if (!user) {
        return res.status(401).json({
            status: "Failed",
            message: "Unauthorized user"
        })

    }

    return res.status(200).json({
        status: "Success",
        message: "User Information Found",
        user: {
            username: user.username,
            email: user.email
        }
    })
}


module.exports = { registeruserController, loginUserController, logoutuserController, getMeController }