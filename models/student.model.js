const { default: mongoose } = require("mongoose")


const Schema=new mongoose.Schema({
    studentName:{
        type:String,
        required:[true,"name is required !"],
    },
    studentAge:{
        type:String,
        required:[true,"age is required !"]
    },
    studentSex:{
        type:String,
        required:[true,"sex is required !"]
    },
     studentClass:{
        type:String,
        required:[true,"class is required !"],  
    }
},{
    timestamps:true
})

const student=mongoose.model("student",Schema)
module.exports=student