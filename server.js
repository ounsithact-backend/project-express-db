const dotenv=require("dotenv")
const app=require("./app")
dotenv.config({path:"./config.env"})

const connectToDataBase = require("./db/connect-db")


const port=process.env.PORT ||5000
connectToDataBase()

app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})