const mongoose = require("mongoose")

const db = async(req,res) =>{

    try{
         await mongoose.connect(process.env.MONGO_URI)
         console.log("mongoDB connected sucessfully")

    }
    catch(err){
        console.log(" mongodb connection failed ! ", err.message)
    }

}
module.exports = db;