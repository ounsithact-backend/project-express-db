const student = require("../models/student.model")

const createStudent= async(req,res,next)=>{
    try {
        console.log(req.body)
        const doc=await student.create(req.body)
       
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
const findAllStudent=async(req,res,next)=>{
    try {
         const doc=await student.find()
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
const findOneStudent= async (req,res,next)=>{
     try {
        const id=req.params.id
        const doc=await student.findById(id)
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
const updateStudent= async (req,res,next)=>{
    try {
        const id=req.params.id
        const doc=await student.findByIdAndUpdate(id,req.body,{
            runValidators:true,
            new:true
        })
        res.status(201).json(
            {
                success:true,
                result:doc
            }
        )
    } catch (error) {
        next()
    }
}
const removeStudent= async (req,res,next)=>{
    try {
        const id=req.params.id
        const doc=await student.findByIdAndDelete(id)
        res.status(201).json(
            {
                success:true,
                result:"deleted success"
            }
        )
    } catch (error) {
        next()
    }
}
module.exports={
    createStudent,
    findAllStudent,
    findOneStudent,
    updateStudent,
    removeStudent
}