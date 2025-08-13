const express=require('express');
const app=express();

const mongoConnect=require('./utilis/db-connection').mongoConnect;
const adminRoutes=require('./routes/adminRoutes');
const shopRoutes=require('./routes/shopRoutes');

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

mongoConnect(()=>{
  app.listen(3000);
})