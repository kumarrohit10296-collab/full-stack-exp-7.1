const express = require('express')
const cors = require('cors')
const app = express()
app.use(express.json())
app.use(cors())

app.get("/api/message",(req,res)=>{
    res.json({msg:"Hello from Express API"})
})

app.listen(3000,()=>console.log("backend running 3000"))
