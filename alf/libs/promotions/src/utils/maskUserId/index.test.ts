import { maskUserId } from './index';

test('Mask user ID with default visible digits and stars', () => {
  const id = '1234567890';
  const expectedMaskedId = '12*****90';
  const maskedId = maskUserId(id);
  expect(maskedId).toBe(expectedMaskedId);
});

test('Mask user ID with custom visible digits and stars', () => {
  const id = '1234567890';
  const visibleDigitsCount = 3;
  const starCount = 7;
  const expectedMaskedId = '123*******890';
  const maskedId = maskUserId(id, visibleDigitsCount, starCount);
  expect(maskedId).toBe(expectedMaskedId);
});

test('Mask user ID with insufficient length', () => {
  const id = '1234';
  const expectedMaskedId = '1*****4';
  const maskedId = maskUserId(id);
  expect(maskedId).toBe(expectedMaskedId);
});
