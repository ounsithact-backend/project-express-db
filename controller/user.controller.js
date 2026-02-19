const user = require("../models/user.model")

const create = async (req,res,next)=>{
    try {
      

        const doc=await user.create(req.body)
        res.status(201).json(
            {
                success:true,
                result:doc
            }
        )
    } catch (error) {
       next(error)
    }
}
const findAll= async (req,res,next)=>{
   try {
    
    const doc=await user.find()    
     res.status(200).json(
        {
            success:true,
            result:doc
        }
    )
   } catch (error) {
       next(error)
   }
}
const findOne= async (req,res,next)=>{
    try {
        const id=req.params.id
        const doc=await user.findById(id)
          res.status(200).json(
        {
            success:true,
            result:doc
        }
    )
    } catch (error) {
       next(error)
    }
}
const update = async (req,res,next)=>{
        try {
            console.log(req.body)
            const id=req.params.id
            const doc=await user.findByIdAndUpdate(id,req.body,{
                runValidators:true,
                new:true
            })
           res.status(200).json(
            {
                success:true,
                result:doc
            } 
           ) 
        } catch (error) {
           next(error)
        }
}
const remove= async (req,res,next)=>{
    try {
        const id=req.params.id
        await user.findByIdAndDelete(id)
        res.status(200).json(
            {
                success:true,
                result:"delete successfully"
            }
        )
    } catch (error) {
       next(error)
    }
}
module.exports={
    create,
    findAll,
    findOne,
    update,
    remove
}