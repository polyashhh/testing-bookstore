const { validateTitle, validateYear, validatePrice, formatBook } = require('../utils/validators');

let books = [];
let nextId = 1;
const getAll = () => books.map(formatBook);
const getById = (id) => {
  const book = books.find(b => b.id === id);
  return book ? formatBook(book) : null;
};
const create = (data) => {
  const titleCheck = validateTitle(data.title);
  if (!titleCheck.valid) return { error: titleCheck.error, status: 400 };

  const yearCheck = validateYear(data.year);
  if (!yearCheck.valid) return { error: yearCheck.error, status: 400 };

  const priceCheck = validatePrice(data.price);
  if (!priceCheck.valid) return { error: priceCheck.error, status: 400 };

  const newBook = {
    id: nextId++,
    title: data.title.trim(),
    author: data.author?.trim() || 'Unknown',
    year: data.year,
    price: data.price
  };
  books.push(newBook);
  return { data: formatBook(newBook), status: 201 };
};
const _reset = () => {
  books = [];
  nextId = 1;
};
const _seed = (data) => {
  books = data.map((b, i) => ({ ...b, id: i + 1 }));
  nextId = data.length + 1;
};

module.exports = { getAll, getById, create, _reset, _seed };