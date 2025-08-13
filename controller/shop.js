const Product=require('../model/product');

exports.getProducts=(req,res)=>{
  Product.fetchAll()
  .then(products=>{
    res.status(200).json(products);
  }).catch(err=>{
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  })
}

exports.getIndex=(req,res)=>{
  Product.fetchAll()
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
