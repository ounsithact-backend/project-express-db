
const express=require("express")
const { create, findAll, findOne, update, remove } = require("../controller/user.controller")

const userRouter=express.Router()

    userRouter
    .route("/")
    .post(create)
    .get(findAll)

    userRouter
    .route("/:id")
    .get(findOne)
    .patch(update)
    .delete(remove)


module.exports={
    userRouter
}    