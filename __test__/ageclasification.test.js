

const { ageClassification, weekFn } = require('../main.js');

describe('Тестування функції ageClassification', () => {
  test('повертає null для від’ємних значень', () => {
    expect(ageClassification(-1)).toBeNull();
  });

  test('повертає "Дитинство" для віку від 0 до 24 включно', () => {
    expect(ageClassification(0)).toBe('Дитинство');
    expect(ageClassification(1)).toBe('Дитинство');
    expect(ageClassification(24)).toBe('Дитинство');
  });

  test('повертає "Молодість" для віку від 24.01 до 44 включно', () => {
    expect(ageClassification(24.01)).toBe('Молодість');
    expect(ageClassification(44)).toBe('Молодість');
  });

  test('повертає "Зрілість" для віку від 44.01 до 65 включно', () => {
    expect(ageClassification(44.01)).toBe('Зрілість');
    expect(ageClassification(65)).toBe('Зрілість');
  });

  test('повертає "Старість" для віку від 65.1 до 75 включно', () => {
    expect(ageClassification(65.1)).toBe('Старість');
    expect(ageClassification(75)).toBe('Старість');
  });

  test('повертає "Довголіття" для віку від 75.01 до 90 включно', () => {
    expect(ageClassification(75.01)).toBe('Довголіття');
    expect(ageClassification(90)).toBe('Довголіття');
  });

  test('повертає "Рекорд" для віку від 90.01 до 122 включно', () => {
    expect(ageClassification(90.01)).toBe('Рекорд');
    expect(ageClassification(122)).toBe('Рекорд');
  });

  test('повертає null для значень понад 122', () => {
    expect(ageClassification(122.01)).toBeNull();
    expect(ageClassification(150)).toBeNull();
  });
});

describe('Тестування функції weekFn', () => {
  test('повертає правильну назву дня для чисел від 1 до 7', () => {
    expect(weekFn(1)).toBe('Понеділок');
    expect(weekFn(2)).toBe('Вівторок');
    expect(weekFn(3)).toBe('Середа');
    expect(weekFn(4)).toBe('Четвер');
    expect(weekFn(5)).toBe("П'ятниця");
    expect(weekFn(6)).toBe('Субота');
    expect(weekFn(7)).toBe('Неділя');
  });

  test('повертає null для некоректних або невідповідних значень', () => {
    expect(weekFn(9)).toBeNull();
    expect(weekFn(1.5)).toBeNull();
    expect(weekFn('2')).toBeNull();
    expect(weekFn(0)).toBeNull();
    expect(weekFn(-1)).toBeNull();
    expect(weekFn(null)).toBeNull();
    expect(weekFn(undefined)).toBeNull();
  });
});