const express = require('express');
const bookRoutes = require('./routes/bookroutes.js');

const app = express();
app.use(express.json());
app.use('/books', bookRoutes);
app.get('/', (req, res) => {
  res.json({
    message: 'Is running',
    endpoints: {
      books: '/books'
    }
  });
});
if (process.argv[1]?.includes('app.js')) {
  app.listen(3000, () => {
    console.log('Сервер: http://localhost:3000');
  });
}

module.exports = app;