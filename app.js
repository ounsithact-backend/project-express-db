const express=require("express")
const { userRouter } = require("./routes/user.router")
const errorGlobal = require("./helper/error_handling")
const notFound = require("./helper/not_found")
const uploadRouter = require("./routes/upload.router")
const productRouter = require("./routes/product.router")
const authRouter = require("./routes/auth.router")
const {authGuard, restrictTo} = require("./quards/auth.guard")
const cookieParser = require("cookie-parser")
const { studentRouter } = require("./routes/student.router")
const app=express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/create",authGuard,userRouter)
app.use("/api/upload",authGuard,uploadRouter) 
app.use("/api/product",authGuard,productRouter)
app.use("/api/student",authGuard,studentRouter)
app.use("/api/auth",authRouter)


app.use(notFound)
app.use(errorGlobal)
module.exports=app