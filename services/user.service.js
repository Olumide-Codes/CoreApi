const mongoose = require('mongoose');
const User = require('../models/user.model.js')
const {hashPassword} = require('../utils/hash.utils.js');

const signupService = async(email, contact, address, password)=>{
  try{
    const existingUser = await User.findOne({email})
    if (existingUser) throw new Error('Email already exist')
    const hashedPassword = await hashPassword(password, 10)
    const newUser = new User({email, contact, address, password: hashedPassword})
    newUser.save();
  
    return{msg: 'signup successfully', status: 200}
  }
  catch(e){
    return{msg: e.message, status: 400}
  }
};

const loginService = async(email, password)=>{
  try{
    const existingUser = await User.findOne({email})
    if (!existingUser) throw new Error('user does not.exist')
    const dbHash = exisitingUser.password
    const isValid = await validatePassword(password, dbHash)
    if (!isValid) throw new Error('incorrect password and email')
    
    return{msg: 'login successfully', data:{username:existingUser.username}, status: 200}
  }
  catch(e){
    return{}
  }
};

module.exports ={
  signupService,
  loginService,
}