const jwt=require("jsonwebtoken")
const createToken= async(data)=>{
    const token= await jwt.sign(data,process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPIER
    })
    return token
}
const verifyToken=(token)=>{
    const payload=jwt.verify(token,process.env.JWT_SECRET)
    return payload
}
module.exports={
    createToken,
    verifyToken
}