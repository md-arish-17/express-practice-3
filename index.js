//inbuilt middleware

// const express = require("express")
// const app = express()

// app.use(express.json())

// app.get("/",(req,res)=>{
//     console.log(req.body)
//     res.send("Hello cosmo boss")
// })

// app.listen(8081,()=>{
//     console.log("Code running at port 8081")
// })


//custom middleware

const express = require("express")
const app = express()

const loggingMiddleware = (req,res,next)=>{
    console.log("logging kr rha hu")
    next()
}
app.use(loggingMiddleware)

const authMiddleware = (req,res,next)=>{
    console.log("auth kr rha hu")
    next()
}
app.use(authMiddleware)

const validationMiddleware = (req,res,next)=>{
    console.log("validation kr rha hu")
    next()
}
app.use(validationMiddleware)

app.get("/",(req,res)=>{
    console.log("Mai route mai hu")
    res.send("My code is running yeyeyeyeyeye")
})

app.listen(8085,()=>{
    console.log("code running at port 8085")
})