const {signupService} = require('../services/user.service.js');

const signup = async(req, res)=>{
  try{
    const {email, contact, address, password} = req.body
    console.log(req.body)
    const data = await signupService(email, contact, address, password)
    res.status(200).json(data)
  }
  catch(e){
    res.status(400).json({error: e.message})
  }
};

const login = async(req, res)=>{
  try{
    const {email, password} =
  }
  catch{
    
  }
};

module.exports={
  signup,
}