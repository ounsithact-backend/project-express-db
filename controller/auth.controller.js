const user = require("../models/user.model")
const { bcryptHash, bcryptCompare } = require("../utils/bcrypt.utils")
const { createToken } = require("../utils/jwt.utils")


const signup= async (req,res,next)=>{
    try {
        //validate password 
        if(!req.body.password){
            return res.status(400).json(
                {
                    success:false,
                    error:"password is required"
                }
            )
        }
        const hashed=await bcryptHash(req.body.password)
        const data={
           ...req.body,
            password:hashed
        }
        
       const doc=await user.create(data)
        res.status(201).json(
            {
                success:true,
                result:doc
            }
        )
        console.log(data)
    } catch (error) {
        next(error)
    }
}

const signin= async(req,res,next)=>{
    try {
        //validate password and email
        const{email,password}=req.body
        if(!email || !password){
            return res.status(400).json(
                {
                    success:false,
                    error:"email and password is required"
                }
            )
        }
            //check if user exist our database or not
          const User=await user.findOne({email})
             console.log(User)
            if(!User){
                return res.status(404).json(
                    {
                        success:false,
                        error:"email not found!"
                    }
                )
            }

             //compare password if isMatch
            const isMatch=await bcryptCompare(password,User.password)
            if(!isMatch){
                return res.status(404).json(
                    {
                        success:false,
                        error:"password does not match!"
                    }
                )
            
            }
 
             //create key or token
             const token= await createToken({userId: User._id})

               //set token via cookie
            res.cookie("token",token,{
                secure:process.env.NODE_ENV !="production",
                httpOnly:true,
                maxAge:process.env.COOKIE_EXPIER *24*60*60*1000,
                sameSite:"Strict"
            })


        res.status(200).json(
            {
                success:true,
                result:{
                    token
                }
            }
        )
    } catch (error) {
        next(error)
    }
}
module.exports={
    signup,
    signin
}