const Product=require('../model/product');
const Order=require('../model/order');
const product = require('../model/product');

exports.getProducts=(req,res)=>{
  Product.find()
  .then(products=>{
    res.status(200).json(products);
  }).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  })
}

exports.getIndex=(req,res)=>{
  Product.find()
  .then(products=>{
    res.status(200).json(products);
  }).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  })
}

exports.getProduct=(req,res)=>{
  const prodId=req.params.productId;
Product.findById(prodId)
.then(product=>{
  if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(product);
  }).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch product' });
  })
};

exports.postCart=(req,res)=>{
  const prodId=req.body.productId;
  Product.findById(prodId).then(product=>{
    return req.user.addToCart(product);
  }).then(result=>{
    console.log(result);
    res.redirect('/cart')
  }).catch(err=>{
    console.log(err);
  })
}

exports.getCart=(req,res)=>{
  req.user.populate('cart.items.productId')
  .execPopulate()
  .then(user=>{
    const products=user.cart.items;
    res.status(200).json(products);
  }).catch(err=>{
    console.log(err);
  })
}

exports.postCartDelete=(req,res)=>{
  const prodId=req.body.productId;
  req.user.removeFromCart(prodId)
  .then(result=>{
    res.redirect('/cart');
  }).catch(err=>{
    console.log(err);
  })
}

exports.postOrder=(req,res)=>{
   req.user.populate('cart.items.productId')
  .execPopulate()
  .then(user=>{
    const products=user.cart.items.map(i=>{
      return {quantity:i.quantity,product:i.productId};
    });
    const order=new Order({
    user:{
      username:req.user.username,
      userId:req.user
    },
    products :products
  });
  return order.save();
  }).then(result=>{
    res.redirect('/orders');
  }).catch(err=>{
    console.log(err);
  })
}

exports.getOrders=(req,res)=>{
  req.user.getOrders().then(orders=>{
    res.status(200).json(orders);
  }).catch(err=>{
    console.log(err);
  })
}