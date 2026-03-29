const mongoose = require('mongoose');

const connectToDB = () =>{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Database connected successfully")
    })
    .catch((err)=>{
        // console.log("Error connecting with Database")
        console.log(err.message)
        process.exit(1)
    })
}

module.exports = connectToDB;