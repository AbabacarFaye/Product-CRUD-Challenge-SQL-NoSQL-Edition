const express = require('express');
const router = express.Router();
const NoSQLcontroller = require('../controllers/NoSQLcontroller');

router.post('/', NoSQLcontroller.createProduct);
router.get('/', NoSQLcontroller.getProducts);
router.get('/:id', NoSQLcontroller.getProductById);
router.put('/:id', NoSQLcontroller.updateProduct);
router.delete('/:id', NoSQLcontroller.deleteProduct);

module.exports = router;
