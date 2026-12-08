const { add, isEven } = require('./app');

test('add additionne deux nombres', () => {
  expect(add(2, 3)).toBe(5);
});

test('isEven reconnait un nombre pair', () => {
  expect(isEven(4)).toBe(true);
  expect(isEven(7)).toBe(false);
});