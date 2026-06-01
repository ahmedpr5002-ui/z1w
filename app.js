require("dotenv").config()
const express = require('express')
const mongoose = require('mongoose')

const ProductRouter = require("./routes/ProductRouter")
const CategoryRouter = require("./routes/CatogeryRouter")
const UserRouter = require("./routes/UserRouter")
const app = express()
const jwt=require("./auth/jwt")
app.use(express.json())



mongoose.connect(process.env.CONNCATION_DB)
.then(()=>{
    console.log("sucssfily connected")
})
.catch((e)=>{
    console.log(e)
})

const port = 3000
app.use(jwt())
app.use("/api",ProductRouter)
app.use("/api",CategoryRouter)
app.use("/api",UserRouter)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
