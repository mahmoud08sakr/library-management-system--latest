const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

router.post('/', auth, role('admin'), bookController.addBook);
router.get('/', auth, bookController.listBooks);
router.get('/search', auth, bookController.searchBooks);
router.put('/:id', auth, role('admin'), bookController.updateBook);
router.delete('/:id', auth, role('admin'), bookController.deleteBook);

module.exports = router;
