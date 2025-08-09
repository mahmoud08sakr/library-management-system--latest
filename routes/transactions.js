const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');

router.post('/borrow', auth, transactionController.borrowBook);

router.put('/return/:id', auth, async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ error: 'Transaction not found' });
    if (transaction.userId.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Only borrower or admin can return' });
    }
    req.transaction = transaction;
    next();
  } catch (err) {
    next(err);
  }
}, transactionController.returnBook);

router.get('/user', auth, transactionController.listUserTransactions);

router.get('/all', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden: Admins only' });
  }
  try {
    const { status, sortBy = 'borrowDate', order = 'desc', page = 1, limit = 10 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sort = {};
    sort[sortBy] = order === 'desc' ? -1 : 1;
    const transactions = await Transaction.find(filter)
      .populate('bookId userId')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));
    const total = await Transaction.countDocuments(filter);
    res.json({ total, page: parseInt(page), limit: parseInt(limit), transactions });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
