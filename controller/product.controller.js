const product=require("../models/product.model")

const create= async(req,res,next)=>{
    try {
        console.log(req.body)
        const doc=await product.create(req.body)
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
const findAll= async(req,res,next)=>{
    try {
        
       
        const searchQuery = {};
        let sortBy = "_id";
        let queryObj={... req.query}
       
        //filttering
        const excludedFields = ['page', 'sort', 'limit', 'search'];
        excludedFields.forEach(el => delete queryObj[el]);

        const newQueryObj = {};
        for (let key in queryObj) {
        if (key.includes("[")) {
            const field = key.split("[")[0];
            const op = key.split("[")[1].replace("]", "");
            if (!newQueryObj[field]) newQueryObj[field] = {};
            newQueryObj[field][op] = queryObj[key];
        } else {
            newQueryObj[key] = queryObj[key];
        }
        }


        let queryStr = JSON.stringify(newQueryObj);
        queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
        queryObj = JSON.parse(queryStr);

            function convertToNumber(obj) {
            for (let key in obj) {
                if (typeof obj[key] === "object") convertToNumber(obj[key]);
                else if (!isNaN(obj[key])) obj[key] = Number(obj[key]);
            }
            }
            convertToNumber(queryObj);


         //searchQuery
        if(req.query.search){
            searchQuery["$text"]={$search:req.query.search}
        }
        //sort
           if (req.query.sort) {
                sortBy = req.query.sort;
            }
        //paginations
                
            const page=req.query.page *1 ||1
            const limit=req.query.limit *1 ||25
            const skip=(page-1)*limit    

            //combinatin
            let query = { ...searchQuery, ...queryObj };
            console.log("Final Query:", query);


        const doc=await product.find(query)
                                .sort(sortBy)
                                .skip(skip)
                                .limit(limit)
                                .populate({
                                    path:"category",
                                    select:"_id name"
                                })
         //page web
          const totalItems= await product.find(query).countDocuments()
         const totalPages=Math.ceil(totalItems/limit)
                            

        return res.status(200).json(
            {
                success:true,
                result:{
                    totalPages,
                    data:doc
                }
            }
        )
      
    } catch (error) {
        next(error)
    }
}
const findOne=async (req,res,next)=>{
    try {
        const id=req.params.id
      
        const doc=await product.findById(id)
       
        res.status(200).json(
            {
                success:true,
                result:doc
            }
        )
        console.log(doc)
    } catch (error) {
        next(error)
    }
}
const update=async (req,res,next)=>{
    try {
        const id=req.params.id
        const doc=await product.findByIdAndUpdate(id,req.body,{
            runValidators:true,
            new:true
        })
        console.log(id)
        res.status(201).json(
            {
                success:true,
                result:doc
            }
        )
        console.log(doc)
    } catch (error) {
        next(error)
    }
}
const remove= async(req,res,next)=>{
    try {
        const id=req.params.id
        const doc=await product.findByIdAndDelete(id)
        if(!doc){
            return res.status(404).json(
                {
                    success:false,
                    error:"Document Not Found"
                }
            )
        }
        res.status(201).json(
            {
                success:true,
                doc:"remove success"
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