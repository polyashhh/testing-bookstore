const service = require('../services/bookservice');

const getBooks = (req, res) => {
  res.json(service.getAll());
};
const getBook = (req, res) => {
  const id = parseInt(req.params.id);
  const book = service.getById(id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
};
const createBook = (req, res) => {
  const result = service.create(req.body);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.status(result.status).json(result.data);
};

module.exports = { getBooks, getBook, createBook };