const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const PORT = 8000;

const Routeform = require('./routes/formRoutes')

app.use(cors({
    origin:"http://localhost:5173",
    method:["GET","POST","PUT","DELETE"],
    credentials:true
}))


app.use(express.json())
app.use(Routeform)

mongoose.connect("mongodb+srv://sarvesh:6382156460@cluster0.w8egpa1.mongodb.net/?appName=Cluster0")
.then(()=>{console.log("connected to db")})
.catch((err) => console.error("❌ MongoDB connection error:", err));

app.listen(PORT, ()=>{
    console.log(`server running at http://localhost:${PORT}`)
})