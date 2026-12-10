const mongoose = require("mongoose")
require("dotenv").config()

async function connectToDB(){

    try{
        await mongoose.connect(process.env.MONGO_DB_URI)
        console.log("Connected to Database ")
    }
    catch(err){
        console.log("Failed to connect with Database:", err.message)
    }

    
}


module.exports = connectToDB;