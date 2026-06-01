const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

router.post('/', supplierController.create);
router.get('/', supplierController.getAll);

module.exports = router;
