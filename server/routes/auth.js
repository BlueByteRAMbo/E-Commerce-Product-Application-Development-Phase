const express = require('express');
const router = express.Router();
const { authUser, getUserProfile } = require('../controllers/authController');
const protect = require('../middleware/auth');
const { body } = require('express-validator');
const validate = require('../middleware/validate');

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

router.post('/login', loginValidation, validate, authUser);
router.get('/me', protect, getUserProfile);

module.exports = router;
