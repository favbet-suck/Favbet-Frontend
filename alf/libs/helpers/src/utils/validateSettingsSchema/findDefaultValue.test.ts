import { findDefaultValue } from '.';

describe('findDefaultValue', () => {
  it('should return an empty array when the path is empty', () => {
    const data = { a: 1 };
    const result = findDefaultValue(data, []);
    expect(result).toEqual([]);
  });

  it('should return the value and the full path when the value exists at the given path', () => {
    const data = { a: { b: 2 } };
    const result = findDefaultValue(data, ['a', 'b']);
    expect(result).toEqual([2, ['a', 'b']]);
  });

  it('should recursively find the nearest default value from a parent path when the exact path is missing', () => {
    const data = { a: { b: 2 } };
    // Path ['a', 'c'] does not exist, so it should fall back to the value at ['a']
    const result = findDefaultValue(data, ['a', 'c']);
    expect(result).toEqual([{ b: 2 }, ['a']]);
  });

  it('should return an empty array when no truthy default is found (falsy value case)', () => {
    const data = { a: 0 }; // 0 is falsy
    const result = findDefaultValue(data, ['a']);
    expect(result).toEqual([]);
  });

  it('should recursively find default for deeply nested missing paths', () => {
    const data = { a: { b: { c: 3 } } };
    // Path ['a', 'b', 'd'] does not exist, so it should fallback to the value at ['a', 'b']
    const result = findDefaultValue(data, ['a', 'b', 'd']);
    expect(result).toEqual([{ c: 3 }, ['a', 'b']]);
  });

  // array
  it('should return the correct value and path when data contains an array and the index is valid', () => {
    const data = { a: [10, 20, 30] };
    const result = findDefaultValue(data, ['a', 1]);
    expect(result).toEqual([20, ['a', 1]]);
  });

  it('should recursively fallback to the parent value when accessing an out-of-bound index in an array property', () => {
    const data = { a: [10, 20, 30] };
    // ['a', 5] is out-of-bound so the fallback should be the array at ['a']
    const result = findDefaultValue(data, ['a', 5]);
    expect(result).toEqual([[10, 20, 30], ['a']]);
  });

  it('should return the correct value when the data itself is an array', () => {
    const data = [1, 2, 3];
    const result = findDefaultValue(data, [1]);
    expect(result).toEqual([2, [1]]);
  });

  it('should return an empty array when the data itself is an array and the index is out-of-bound', () => {
    const data = [1, 2, 3];
    const result = findDefaultValue(data, [5]);
    // Since the index is out-of-bound, the recursion will eventually use an empty path, returning []
    expect(result).toEqual([]);
  });

  it('should recursively fallback to parent value when an array element is falsy', () => {
    const data = { a: [0, 2, 3] };
    // The element at ['a', 0] is 0 (falsy), so it should fallback to the parent's value at ['a']
    const result = findDefaultValue(data, ['a', 0]);
    expect(result).toEqual([[0, 2, 3], ['a']]);
  });
});
