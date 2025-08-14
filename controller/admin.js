const Product=require('../model/product');

exports.getAddProduct=(req,res)=>{

}

exports.addProduct=(req,res)=>{
  const {title,price,description,imageUrl}=req.body;
  const product=new Product({
    title:title,
    price:price,
    description:description,
    imageUrl:imageUrl,
    userId:req.user
  });
  product.save().then(result=>{
   res.status(201).json({
        message: 'Product created successfully',
        productId: result.insertedId || null
      });
  }).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to create product' });
  })
}

exports.getProducts=(req,res)=>{
  Product.find()
  // .select('title price-_id')
  // .populate('userId','name')
  .then(products=>{
    res.status(200).json(products);
    })
.catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  })
}

exports.getEditProduct=(req,res)=>{
  const editMode=req.query.edit;
  if(!editMode){
    return res.redirect('/');
  }
  const prodId=req.params.productId;
  Product.findById(prodId)
  .then(product=>{
    if(!product){
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
  }).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch product' });
  })
}

exports.postEditProduct=(req,res)=>{
  const prodId=req.body.productId;
  const updatedTitle=req.body.title;
  const updatedPrice=req.body.price;
  const updatedDesc=req.body.description;
  const updatedImageUrl=req.body.imageUrl;
  
  Product.findById(prodId).then(product=>{
    product.title=updatedTitle;
    product.price=updatedPrice;
    product.description=updatedDesc;
    product.imageUrl=updatedImageUrl;
    return product.save()
  })
.then(()=>{
  res.status(200).json({ message: 'Product updated successfully' });
}).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to update product' });
  })
};

exports.postdeleteProduct=(req,res)=>{
  const prodId=req.body.productId;
  Product.findByIdAndDelete(prodId)
  .then(()=>{
    res.status(200).json({ message: 'Product deleted successfully' });
  }).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to delete product' });
  })
}