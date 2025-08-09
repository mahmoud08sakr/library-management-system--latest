const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  borrowDate: { type: Date, required: true, default: Date.now },
  returnDate: { type: Date },
  status: { type: String, required: true, enum: ['borrowed', 'returned'] }
});

module.exports = mongoose.model('Transaction', transactionSchema);
