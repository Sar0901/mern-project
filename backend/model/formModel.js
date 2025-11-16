const mongoose = require('mongoose')

const formSchema = new mongoose.Schema({
    name : String,
    age : Number,
    email : String,
    password : String
})

module.exports = mongoose.model("form",formSchema)