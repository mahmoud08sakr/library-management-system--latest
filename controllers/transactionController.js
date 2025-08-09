const Transaction = require('../models/Transaction');
const Book = require('../models/Book');
const { borrowSchema } = require('../validation/transaction');

exports.borrowBook = async (req, res, next) => {
  try {
    const { error } = borrowSchema.validate({ userId: req.user.userId, bookId: req.body.bookId });
    if (error) return res.status(400).json({ error: error.details[0].message });

    const book = await Book.findById(req.body.bookId);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    if (book.availableCopies < 1) return res.status(400).json({ error: 'No available copies' });

    // Create transaction
    const transaction = new Transaction({
      userId: req.user.userId,
      bookId: req.body.bookId,
      status: 'borrowed'
    });
    await transaction.save();
    // Update book's availableCopies
    book.availableCopies -= 1;
    await book.save();
    res.status(201).json(transaction);
  } catch (err) {
    next(err);
  }
};

exports.returnBook = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ error: 'Transaction not found' });
    if (transaction.status === 'returned') return res.status(400).json({ error: 'Book already returned' });

    transaction.status = 'returned';
    transaction.returnDate = new Date();
    await transaction.save();

    // Increment book's availableCopies
    const book = await Book.findById(transaction.bookId);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }
    res.json(transaction);
  } catch (err) {
    next(err);
  }
};

exports.listUserTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.userId }).populate('bookId');
    res.json(transactions);
  } catch (err) {
    next(err);
  }
};
