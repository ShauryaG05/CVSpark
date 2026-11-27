const mongoose = require("mongoose")
require("dotenv").config()

async function connectToDB(){

    try{
        await mongoose.connect(process.env.DB_URI)
        console.log("Connected to Database ")
    }
    catch(err){
        console.log("Failed to connect with Database ")
    }

    
}


module.exports = connectToDB;