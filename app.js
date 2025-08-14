require('dotenv').config();

const express=require('express');
const app=express();

const mongoose=require('mongoose');

const adminRoutes=require('./routes/adminRoutes');
const shopRoutes=require('./routes/shopRoutes');

const User=require('./model/user');
const Product=require('./model/product');

app.use(express.static(path.join(__dirname,'public')));

app.use((req,res,next)=>{
  User.findById(1)
  .then(user=>{
    req.user=user;
    next();
  }).catch(err=>{
    console.log(err);
  })
})

app.use('/admin',adminRoutes);
app.use(shopRoutes);

mongoose.connect(process.env.URL).then(result=>{
  User.findOne().then(user=>{
    if(!user){
const user=new User({
    username:'poor',
    email:'poor@gmail.com',
    cart:{
      items:[]
    }
  });
  user.save();
    }
  })
  app.listen(3000)
}).catch(err=>{
  console.log(err);
})