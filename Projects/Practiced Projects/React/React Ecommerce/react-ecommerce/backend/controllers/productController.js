const ProductModel = require('../models/productModel')

//Get  Products API - /api/v1/products
exports.getProducts = async (req, res, next) =>{

    const products = await ProductModel.find({});

    res.json({
        sucess:true,
        products
    })
}

//Get Single Products API - /api/v1/products/:id
exports.getSingleProducts = async (req, res, next) =>{
    try{
        const product = await ProductModel.findById(req.params.id);
        res.json({
            sucess:true,
            product,
        })

    }catch(error){
        res.status(404).json({
            sucess:false,
            "message": 'Unable to find the product with that ID',
        })
    }  
    
}