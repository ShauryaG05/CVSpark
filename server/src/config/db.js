const mongoose = require("mongoose")
require("dotenv").config()

async function connectToDB(){

    try{
        console.log(process.env.MONGO_DB_URI)
        await mongoose.connect(process.env.MONGO_DB_URI)
        console.log("Connected to Database ")
    }
    catch(err){
        console.log("Failed to connect with Database ")
    }

    
}


module.exports = connectToDB;