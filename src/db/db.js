const mongoose = require("mongoose")

function connectToDb(){
    mongoose.connect("mongodb+srv://panchalkunal2002:MAV9GZOnz4LXvcYb@cluster0.bzslwcr.mongodb.net/cohort")
    .then(() =>{
        console.log("Connect to DB");
        
    })
}

module.exports = connectToDb