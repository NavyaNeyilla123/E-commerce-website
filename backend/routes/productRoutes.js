const express = require('express');
const router = express.Router();
const { getProducts, createProduct } = require('../controllers/productController');
const protect = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

// 1. THIS IS THE GET ROUTE FOR THE CATALOG
router.get('/', getProducts);

// 2. THIS IS THE POST ROUTE (Make sure 'protect' and 'admin' are completely removed here)
router.post('/', createProduct);

module.exports = router;