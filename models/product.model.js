const { default: mongoose } = require("mongoose");

const Schema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is required !"],
        unique:true
    },
    category:{
        type:String,
        required:[true,"category is required !"],
       
    },
    costPrice:{
       type:Number,
       required:[true,"cost price is required"],
       min:0
    },
    salePrice:{
        type:Number,
        required:[true,"sale price is required"],
        min:0
    },
    currentStock:{
        type:Number,
        default:0
    },
    description:{
        type:String
    }
},{
    timestamps:true
    
})

Schema.index(
    { 
    name: "text", 
    description: "text"
    }
);

const product=mongoose.model("product",Schema)

module.exports=product