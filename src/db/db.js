const mongoose = require("mongoose")


async function connectDB(){
    await mongoose.connect("mongodb+srv://yt-demo:KuUMLNlX8irVtLCU@cluster0.ixji0sy.mongodb.net/halley")

    console.log("connect to db")
}
    

module.exports = connectDB;

