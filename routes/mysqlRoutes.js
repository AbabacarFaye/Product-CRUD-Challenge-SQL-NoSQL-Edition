const express = require('express');
const router = express.Router();
const SQLcontroller = require('../controllers/SQLcontroller');

router.post('/', SQLcontroller.createProduct);
router.get('/', SQLcontroller.getProducts);
router.get('/:id', SQLcontroller.getProductById);
router.put('/:id', SQLcontroller.updateProduct);
router.delete('/:id', SQLcontroller.deleteProduct);

module.exports = router;
