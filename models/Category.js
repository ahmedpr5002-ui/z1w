const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    unique: true,
    trim: true,
    maxlength: [32, 'Too long category name']
  },

  img: String
}, { timestamps: true });


const Category = mongoose.model('Category', CategorySchema);
module.exports = Category