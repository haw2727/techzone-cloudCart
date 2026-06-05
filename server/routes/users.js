const express = require('express');
const { getUsers, deleteUser, toggleAdmin } = require('../controllers/userController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, adminAuth, getUsers);
router.delete('/:id', auth, adminAuth, deleteUser);
router.put('/:id/admin', auth, adminAuth, toggleAdmin);

module.exports = router;
