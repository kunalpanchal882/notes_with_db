const express = require("express")
const connectToDb = require("./src/db/db")
const noteModel = require("./src/models/note.model")

const app = express()
app.use(express.json)
connectToDb()

app.post('note',(req,res) => {
    const {title,content} = req.body

    console.log(title,content)
})



app.listen(3000,() => {
    console.log("server is running on port 3000");
})