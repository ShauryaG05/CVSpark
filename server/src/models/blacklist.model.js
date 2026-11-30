const mongoose = require("mongoose")

const blacklistTokenSchema = new mongoose.Schema({
    token: {
        type : String,
        required : ["true" , "Token to be added" ],

    },
    timestamps: true
}) 


const tokenBlacklistModel = mongoose.model("backlistTokens", blacklistTokenSchema)

module.exports = tokenBlacklistModel