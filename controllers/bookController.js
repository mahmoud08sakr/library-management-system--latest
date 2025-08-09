const Book = require('../models/Book');
const { bookSchema } = require('../validation/book');

exports.addBook = async (req, res, next) => {
  try {
    const { error } = bookSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
};

exports.listBooks = async (req, res, next) => {
  try {
    let sort = {};
    if (req.query.sortBy === 'title') sort.title = 1;
    if (req.query.sortBy === 'publishedYear') sort.publishedYear = 1;
    const books = await Book.find().sort(sort);
    res.json(books);
  } catch (err) {
    next(err);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const { error } = bookSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    next(err);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    next(err);
  }
};

exports.searchBooks = async (req, res, next) => {
  try {
    const { q, author, title, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } }
      ];
    }
    if (title) filter.title = { $regex: title, $options: 'i' };
    if (author) filter.author = { $regex: author, $options: 'i' };
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const books = await Book.find(filter).skip(skip).limit(parseInt(limit));
    const total = await Book.countDocuments(filter);
    res.json({
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      books
    });
  } catch (err) {
    next(err);
  }
};
