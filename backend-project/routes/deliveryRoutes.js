const express = require('express');
const router = express.Router();
const deliveryController = require('../controllers/deliveryController');

router.post('/', deliveryController.create);
router.get('/', deliveryController.getAll);
router.get('/:id', deliveryController.getById);
router.put('/:id', deliveryController.update);
router.delete('/:id', deliveryController.delete);

module.exports = router;
