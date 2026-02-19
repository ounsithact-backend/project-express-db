const user = require("../models/user.model")
const { verifyToken } = require("../utils/jwt.utils")


const authGuard=async(req,res,next)=>{
    try {
        let token=null
        
            if(req.cookies.token){
                token=req.cookies.token
                
            }else if(req.headers.authorization){
                let authHeader=req.headers.authorization.split(' ')
                if(authHeader[0]=="Bearer" && authHeader[1]){
                    token=authHeader[1]
                }
               
            }
            
    
            if(!token){
                return res.status(401).json(
                    {
                        success:false,
                        token:"token invalid or expired"
                    }
                )
            }

            const payload=verifyToken(token)
            

            const User= await user.findById(payload.userId)
            console.log(User)
            if(!User){
               return res.status(401).json(
               {
                success:false,
                error:"can nots access" 
               }
                )
            } 
            User.password=undefined
            req.User=user
             next()
           
    } catch (error) {
        res.status(500).json(
            {
                success:false,
                error:"error in catch"
            }
        )
    }
}
module.exports=authGuard