const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
  checkout
} = require('../controllers/productController');
const protect = require('../middleware/auth');
const admin = require('../middleware/admin');
const { body } = require('express-validator');
const validate = require('../middleware/validate');

const productValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('imageUrls').isArray({ min: 1 }).withMessage('At least one image URL is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer')
];

router.get('/categories', getCategories);
router.post('/checkout', checkout);

router.route('/')
  .get(getProducts)
  .post(protect, admin, productValidation, validate, createProduct);

router.route('/:id')
  .get(getProductById)
  .put(protect, admin, productValidation, validate, updateProduct)
  .delete(protect, admin, deleteProduct);

module.exports = router;
