const request = require('supertest');
const app = require('../../src/app');
const service = require('../../src/services/bookservice');

describe('BookStore — Функциональные тесты', () => {
  beforeEach(() => service._reset());

  describe('POST /books', () => {
    test('201: Создаёт книгу с валидными данными', async () => {
      const res = await request(app)
        .post('/books')
        .send({
          title: 'War and Peace',
          author: 'Leo Tolstoy',
          year: 1869,
          price: 29.99
        })
        .set('Accept', 'application/json');

      expect(res.status).toBe(201);
      expect(res.body).toMatchObject({
        id: 1,
        title: 'War and Peace',
        author: 'Leo Tolstoy',
        year: 1869,
        price: 29.99
      });
    });

    test('400: Отклоняет книгу с невалидным названием', async () => {
      const res = await request(app)
        .post('/books')
        .send({
          title: 'X',
          author: 'Author',
          year: 2024,
          price: 10
        });

      expect(res.status).toBe(400);
      expect(res.body.error).toContain('Title too short');
    });
  });
});