const mongoose = require('mongoose')
const Schema = mongoose.Schema
const slotSchema= new Schema({
    name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },

  time: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price must be a positive number']
  },
  lim: {
    type: Number,
    default:0,
    
    min: [0, 'Price must be a positive number'],
    max:[5,"kkkkkkkkkkk"]
  }
}, { timestamps: true }); 


const Slot = mongoose.model('Slot', slotSchema);
module.exports = Slot