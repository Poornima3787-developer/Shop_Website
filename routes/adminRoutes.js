const express=require('express');
const router=express.Router();
const adminController=require('../controller/admin');

 router.get('/add-products',adminController.getAddProduct)
 router.get('/products',adminController.getProducts);
 router.post('/add-product',adminController.addProduct);
 router.get('/edit-product/:productId',adminController.getEditProduct);
 router.post('/edit-product',adminController.postEditProduct);
 router.post('/delete-product',adminController.postdeleteProduct);

module.exports=router;