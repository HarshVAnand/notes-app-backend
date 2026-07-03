const express = require('express');

const noteMode = require("./models/note.model");
const noteModel = require('./models/note.model');

const app = express();
app.use(express.json()) //middleware

/*

Total 4 apis are going to be there in the notes app:-
    POST /notes => Create a note
    GET /notes => Get all notes
    DELETE /notes/:id => Delete a note
    PATCH /notes/:id => Update a note

*/

app.post("/notes", async (req,res)=>{

    const data = req.body
    await noteModel.create({
        title: data.title, 
        description: data.description
    })

    res.status(201).json({
        message:"Note created"
    })
})
app.get("/notes", async(req,res) => {

    const notes = await noteModel.find(); //find() method always returns in array[]
    // there is a similar method like find(), it is findOne(), unlike find() this method only finds one request and we have to give condition in it for it to work
    // if condition not matched, then findOne() method returns null

    // we can also give condition in find() method
    // if condition is not matched here, then it returns empty array
/*
    IN SIMPLER TERMS:
    find => [{},{}] OR []
    findOne => {} or null

*/
    res.status(200).json({
        message: "Note fetched successfully",
        notes: notes
    })

});
app.delete("/notes/:id", async(req,res) => {
    const id = req.params.id
    await noteModel.findOneAndDelete({
        _id: id
    })
    res.status(200).json({
        message: "note deleted successfully"
    })
})
app.patch("/notes/:id", async(req,res)=>{
    const id = req.params.id;
    const description = req.body.description

    await noteModel.findOneAndUpdate({_id: id},{description: description})
    res.status(200).json({
        message: "note updated successfully"
    })
    //pehle object mei btate hai ki kiske basis pe find krna hai aur dusre object mei ki kya update krna hai

})


module.exports = app;
