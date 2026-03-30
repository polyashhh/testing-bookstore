const validateTitle = (title) => {
  if (typeof title !== 'string') return { valid: false, error: 'Title must be a string' };
  const trimmed = title.trim();
  if (trimmed.length < 2) return { valid: false, error: 'Title too short (min 2 chars)' };
  if (trimmed.length > 100) return { valid: false, error: 'Title too long (max 100 chars)' };
  return { valid: true, error: null };
};
const validateYear = (year) => {
  if (typeof year !== 'number' || !Number.isInteger(year)) {
    return { valid: false, error: 'Year must be an integer' };
  }
  const currentYear = new Date().getFullYear();
  if (year < 1450 || year > currentYear + 1) {
    return { valid: false, error: `Year must be between 1450 and ${currentYear + 1}` };
  }
  return { valid: true, error: null };
};
const validatePrice = (price) => {
  if (typeof price !== 'number' || isNaN(price)) {
    return { valid: false, error: 'Price must be a number' };
  }
  if (price < 0) return { valid: false, error: 'Price cannot be negative' };
  if (price > 99999.99) return { valid: false, error: 'Price too high' };
  return { valid: true, error: null };
};
const formatBook = (book) => ({
  id: book.id,
  title: book.title.trim(),
  author: book.author,
  year: book.year,
  price: Math.round(book.price * 100) / 100
});
const filterBooks = (books, { author, minYear, maxYear }) => {
  return books.filter(book => {
    if (author && !book.author.toLowerCase().includes(author.toLowerCase())) return false;
    if (minYear && book.year < minYear) return false;
    if (maxYear && book.year > maxYear) return false;
    return true;
  });
};

module.exports = { validateTitle, validateYear, validatePrice, formatBook, filterBooks};