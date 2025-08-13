const Product=require('../model/product');

exports.addProduct=(req,res)=>{
  const {title,price,description,imageUrl}=req.body;
  const product=new Product({title,price,description,imageUrl,null,
    req.user._id});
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
  Product.fetchAll()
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
   const product=new Product(updatedTitle,updatedPrice,updatedDesc,updatedImageUrl,prodId);
product.save().then(()=>{
  res.status(200).json({ message: 'Product updated successfully' });
}).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to update product' });
  })
};

exports.postdeleteProduct=(req,res)=>{
  const prodId=req.body.productId;
  Product.deleteById(prodId)
  .then(()=>{
    res.status(200).json({ message: 'Product deleted successfully' });
  }).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to delete product' });
  })
}