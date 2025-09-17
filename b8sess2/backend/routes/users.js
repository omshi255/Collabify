const express = require('express');
const router = express.Router();
const {getProfile, listUsers} = require('../controllers/userController')
const protect = require('../middleware/auth')
const authorize = require('../middleware/role')

router.get('/me', protect, getProfile);
router.get('/',protect, authorize('admin'), listUsers);

module.exports = router;