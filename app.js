const express=require('express');
const app=express();

const mongoConnect=require('./utilis/db-connection').mongoConnect;
const adminRoutes=require('./routes/adminRoutes');
const shopRoutes=require('./routes/shopRoutes');

const User=require('./model/user');
const Product=require('./model/product');

app.use(express.static(path.join(__dirname,'public')));

app.use((req,res,next)=>{
  User.findById(1)
  .then(user=>{
    req.user=new User(user.name,user.email,user._id,user.cart);
    next();
  }).catch(err=>{
    console.log(err);
  })
})

app.use('/admin',adminRoutes);
app.use(shopRoutes);

mongoConnect(()=>{
  app.listen(3000);
})