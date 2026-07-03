// the use of this file is to tell our database how the data we are planning to save there is going to look

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: String, 
    description: String,
})

const noteModel = mongoose.model("note", noteSchema) //we have created this noteModel because it lets us perform curud operations on the database 
module.exports = noteModel; 