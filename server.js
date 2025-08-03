const express = require("express")
const connectToDb = require("./src/db/db")
const noteModel = require("./src/models/note.model")

const app = express()
app.use(express.json())
connectToDb()

app.post('/notes',async(req,res) => {
    const {title,content} = req.body
  

    await noteModel.create({
        title,content
    })

    res.json({
        message:"notes created succesfully"
    })
})

app.get('/notes',async(req,res) => {
    const note = await noteModel.find()

    res.json({
        message:"data is fetch sucessfuly",
        note
    })
})

app.delete('/notes/:id',async(req,res) => {
    const id = req.params.id

    await noteModel.findOneAndDelete({
        _id:id
    })

    res.json({
        message:"notes deleted"
    })

})

app.patch('/notes/:id',async(req,res) => {
    const noteId = req.params.id
    const {title} = req.body

    await noteModel.findOneAndUpdate({
        _id:noteId
    },{
        title:title
    })

    res.json({
        message:"notes updated"
    })
})


app.listen(3000,() => {
    console.log("server is running on port 3000");
})