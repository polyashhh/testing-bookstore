const express = require('express');
const controller = require('../controllers/bookcontroller.js');

const router = express.Router();
router.get('/', controller.getBooks);
router.get('/:id', controller.getBook);
router.post('/', controller.createBook);

module.exports = router;