const express=require('express');
const router=express.Router();
const shopController=require('../controller/shop');

router.get('/',shopController.getIndex);
router.get('/products',shopController.getProducts);
router.get('/products/:productId',shopController.getProduct);
router.post('/cart',shopController.postCart);
router.post('/cart-delete-item',shopController.postCartDelete);

module.exports=router;