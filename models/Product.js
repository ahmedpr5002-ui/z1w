const mongoose = require('mongoose')
const Schema = mongoose.Schema
const productSchema= new Schema({
    name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },

  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price must be a positive number']
  },
  category: {
    type: String,
    required: [true, 'Please select a category']
  },
  stock: {
    type: Number,
    required: true,
    default: 0
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true }); 


const Product = mongoose.model('Product', productSchema);
module.exports = Product