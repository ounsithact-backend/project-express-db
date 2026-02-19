
const express=require("express")
const path=require("path")
const fs=require("fs")
const multer=require("multer")


const diskStorage=multer.diskStorage({

    destination:(req,file,cb)=>{
        const folderPath=path.join(__dirname,"../upload")
        fs.mkdirSync(folderPath,{recursive:true})
        cb(null,folderPath)
    },
    filename:(req,file,cb)=>{
        console.log(file)
       const extName=path.extname(file.originalname)
       const fileName=Date.now()+extName
       cb(null,fileName)
    }
})

    const fileFilter=(req,file,cb)=>{
        const allowedTypes=["image/jpeg","image/png","image/gif","image/jpg"]
        if(allowedTypes.includes(file.mimetype)){
            cb(null,true)
        }else{
            cb(new Error("Only Jpeg png jpg gif"),false)
        }
    }

const upload=multer({
    storage:diskStorage,
    fileFilter:fileFilter,
    limits:{
        fileSize:5*1024*1024
    }
})

const uploadFile=(req,res)=>{
    upload.single("image")(req,res,err=>{
       try{
             if(err ){
            return res.status(400).json(
                {
                    success:false,
                    error:err.message
                }
            )
        }if(!req.file){
            return res.status(404).json(
                {
                    success:false,
                    error:"file Upload Not Found"
                }
            )
        }else{
            return res.status(200).json(
                {
                    success:true,
                    message:"upload File Successfully",
                    file:req.file.filename
                }
            )
        }
       }catch(error){
        return res.status(500).json(
            {
                success:false,
                file:"Server error"
            }
        )
       }
         
    })
}

const removeFile=(req,res)=>{
    console.log(req.body)
  
    try{
          if(!req.body.image){
             return res.status(400).json(
            {
                success:false,
                error:"required image"
            }
            )
         }
         
        //   const imagePath=path.join(__dirname,("../public",req.body.image))

         const imagePath = path.join(process.cwd(), "upload", req.body.image);
         console.log("Looking for file at:", imagePath);
         if(fs.existsSync(imagePath)){
            fs.unlinkSync(imagePath)
            return res.status(200).json(
                {
                    success:true,
                    result:"delete image successfully"
                }
            )

        }else{
            return res.status(404).json(
                {
                    success:false,
                    result:"image not found!"
                }
            )
        }
    }catch(error){
        console.log(error)
        return res.status(500).json(
            {
                success:false,
                error:"server error"
            }
        )
    }
}
module.exports={
    uploadFile,
    removeFile
}
