const mongoose = require("mongoose")
const blackListModel = require("../models/blacklist.model")
const tokenBlacklistModel = require("../models/blacklist.model")


async function authUser(req,res,next) {

    const token = req.cookie.token

    if (token) {
        const isTokenBlacklisted = await tokenBlacklistModel.findOne({token})
        

        if(isTokenBlacklisted){
            return res.status(401).json({
                status :"Failed",
                message : "unauthorized action"
            })

        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            req.user = decoded
 
            next()
        } catch(err){
            return res.status(401).json({
                status :"Failed",
                message : "unauthorized action"
            })
        }
        
    }

}

module.exports = authUser;