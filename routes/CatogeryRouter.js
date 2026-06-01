const express = require('express')
const Router = express.Router()
const Category = require('../models/Category')
Router.get('/category', async (req, res) => {
    const categoryList=await Category.find()
    if(Category){
        res.status(200).send(categoryList)
    }
    else{
        res.send("erorr").status(400)
    }
    })
Router.get('/category/:id', async (req, res) => {
  const id=req.params.id
    const categoryFind=await Category.find({_id:id})
    if(!Category){
      res.send("erorr").status(400)
    }
    else{
      res.status(200).send(categoryFind)
    }
    })
Router.post('/category', (req, res) => {
  const { name,img}=req.body
  const newCategory = new Category({
    name,
   img

  })
  newCategory.save()
  .then(()=>{
    res.status(201).send("sucssfuly created")
  })
  .catch(()=>{
    res.status(401).send("Dis sucssfuly created")
  })
})

Router.delete("/category/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return res.status(404).send("Category not found");
    }

    res.status(200).send({
      message: "Successfully deleted",
      data: deletedCategory
    });
  } catch (error) {
    res.status(400).send("Invalid ID or Server Error");
  }
});
module.exports =Router