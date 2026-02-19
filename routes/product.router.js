
const express=require("express")
const { create, findAll, findOne, update, remove } = require("../controller/product.controller")

const productRouter=express.Router()

    productRouter
        .route("/")
        .post(create)
        .get(findAll)

    productRouter
        .route("/:id")
        .get(findOne)
        .patch(update)
        .delete(remove)

module.exports=productRouter