
const express=require("express")
const { uploadFile, removeFile } = require("../controller/upload.controller")
const uploadRouter=express.Router()

    uploadRouter
    .route("/")
    .post(uploadFile)
    .delete(removeFile)

module.exports=uploadRouter    