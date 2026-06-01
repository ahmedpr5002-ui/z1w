const express = require('express')
const Router = express.Router()
const Product = require('../models/Product')
Router.get('/products', async (req, res) => {
    const productsList=await Product.find()
    if(productsList){
        res.status(200).send(productsList)
    }
    else{
        res.send("erorr").status(400)
    }
    })
Router.get('/products/count', async (req, res) => {
    const productsCount=await Product.countDocuments()
    if(productsCount){
        res.status(200).send({Products_Count:productsCount})
    }
    else{
        res.send("erorr").status(400)
    }
    })
Router.post('/products', (req, res) => {
  const { name,price,category,stock}=req.body
  const newProduct = new Product({
    name,
    price,
    category,
     stock

  })
  newProduct.save()
  .then(()=>{
    res.status(201).send("sucssfuly created")
  })
  .catch(()=>{
    res.status(401).send("Dis sucssfuly created")
  })
})
Router.delete("/products/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedProducts = await Product.findByIdAndDelete(id);

    if (!deletedProducts) {
      return res.status(404).send("products not found");
    }

    res.status(200).send({
      message: "Successfully deleted",
      data: deletedProducts
    });
  } catch (error) {
    res.status(400).send("Invalid ID or Server Error");
  }
});
module.exports =Router