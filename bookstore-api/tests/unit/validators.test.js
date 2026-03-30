const { validateTitle, validateYear, validatePrice, formatBook, filterBooks} = require('../../src/utils/validators');

describe('validateTitle', () => {
  test('Отклоняет пустую строку', () => {
    expect(validateTitle('')).toEqual({ valid: false, error: 'Title too short (min 2 chars)' });
  });
  test('Отклоняет строку из 1 символа', () => {
    expect(validateTitle('A').valid).toBe(false);
  });

  test('Принимает строку из 2 символов (граничное значение)', () => {
    expect(validateTitle('It').valid).toBe(true);
  });

  test('Принимает строку из 100 символов (граничное значение)', () => {
    expect(validateTitle('a'.repeat(100)).valid).toBe(true);
  });

  test('Отклоняет строку из 101 символа (граничное значение)', () => {
    expect(validateTitle('a'.repeat(101)).valid).toBe(false);
  });
});

describe('validateYear', () => {
  const currentYear = new Date().getFullYear();

  test('Отклоняет год до 1450', () => {
    expect(validateYear(1449).valid).toBe(false);
  });

  test('Принимает 1450 (нижняя граница)', () => {
    expect(validateYear(1450).valid).toBe(true);
  });

  test('Принимает текущий год', () => {
    expect(validateYear(currentYear).valid).toBe(true);
  });

  test('Принимает следующий год (верхняя граница)', () => {
    expect(validateYear(currentYear + 1).valid).toBe(true);
  });

  test('Отклоняет не целое число', () => {
    expect(validateYear(2024.5).valid).toBe(false);
  });
});


