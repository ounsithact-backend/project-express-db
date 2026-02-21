const { default: mongoose } = require("mongoose");

const Schema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is required"]
    },
   email: {
    type: String,
    required: [true, " Email is required!"], 
    unique: true,
    lowercase: true, 
    trim: true, 
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "សូមបញ្ចូល Email ដែលត្រឹមត្រូវ"] 
    },
    password:{
        type:String,
        required:[true,"password is required !"],
        minlength: 8
    },
    role: { 
    type: String,
    enum: ["user", "Admin"],
    default: "user"
    },

    position:{
        type:String
    }
    

},{
    timestamps:true
})
const user=mongoose.model("user",Schema)
module.exports=user