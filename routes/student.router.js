const express=require("express")
const { createStudent, findAllStudent, findOneStudent, updateStudent, removeStudent } = require("../controller/student.controller")
const studentRouter=express.Router()

    studentRouter
        .route('/')
        .post(createStudent)
        .get(findAllStudent)
    studentRouter
    .route("/:id")
    .get(findOneStudent)
    .patch(updateStudent) 
    .delete(removeStudent)   

module.exports={
    studentRouter
}        