const express = require ("express");
const app = express ();
const mongoose = require('mongoose');
const userRoute = require('./routes/user.route.js');



const uri = 'mongodb+srv://MyNewDb:Olumide@cluster0.rulydyg.mongodb.net/CoreApi?retryWrites=true&w=majority'
//connect mongodb
const connectDB = async()=>{
  try{
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('mongoDB active!!')
  }
  catch(e){
    console.error('DB error:', (e));
  }
};
connectDB();

app.use(express.json());
app.use('/api', userRoute);

app.listen(5000, ()=>{
  console.log('server is running');
});