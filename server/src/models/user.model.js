const mongoose = require("mongoose")



const userScheme = new mongoose.Schema({
    username : {
        type: String,
        unique : true,
        required: true
    },

    email : {
        type: String,
        unique: [true,"Account already exist with this email address"],
        required:true
    },
    password : {
        type: String,
        required: true,

    },
    target_role : {
        type: String
    }
})

const userModel = mongoose.model("users",userScheme)

module.exports = userModel;