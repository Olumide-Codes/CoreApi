const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email:{
    type: String,
    required: true,
    unique: true,
  },
  contact:{
    type: String,
    required: true,
    unique: true,
  },
  address:{
    type: String,
    required: true,
    unique: false,
  },
  password:{
    type: String,
    required: true,
    unique: true,
  },
});

module.exports = mongoose.model('User', userSchema);