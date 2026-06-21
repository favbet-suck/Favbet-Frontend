import {
  getLocalStorageValue,
  getSessionStorageValue,
  getStorageValue,
  removeLocalStorageItem,
  removeSessionStorageItem,
  removeStorageValue,
  setLocalStorageValue,
  setSessionStorageValue,
  setStorageValue
} from './index';

const nonWritablekey = 'nonWritablekey';
const key = 'testKey';
const newValue = 'testValue';
const objValue = { test: true };
const notCorrectJSON = '{ notCorrectJSON: true }';
const storage = 'localStorage';

describe('storage', () => {
  it('setStorageValue and getStorageValue "string", not convert', () => {
    setStorageValue(storage, key, newValue);
    expect(getStorageValue(storage, key)).toBe(newValue);
  });

  it('setStorageValue and getStorageValue "object", convert to JSON', () => {
    setStorageValue(storage, key, objValue);
    expect(getStorageValue(storage, key)).toEqual(objValue);
  });

  it('removeStorageValue', () => {
    setStorageValue(storage, key, objValue);
    removeStorageValue(storage, key);
    expect(getStorageValue(storage, key)).toBe(undefined);
  });

  it('writing and reading data from localStorage', () => {
    setLocalStorageValue(key, newValue);
    expect(getLocalStorageValue(key)).toBe(newValue);
  });
  it('checking if the written value is removed from localStorage', () => {
    setLocalStorageValue(key, newValue);
    removeLocalStorageItem(key);
    expect(getLocalStorageValue(key)).toBe(undefined);
  });
  it('return the default value if the value for the key is not found in localStorage', () => {
    expect(getLocalStorageValue(nonWritablekey, newValue)).toBe(newValue);
  });

  it('check typeof of return value localStorage', () => {
    setLocalStorageValue(key, newValue);
    expect(typeof getLocalStorageValue(key)).toBe('string');
  });

  it('writing and reading data from sessionStorage', () => {
    setSessionStorageValue(key, newValue);
    expect(getSessionStorageValue(key)).toBe(newValue);
  });
  it('checking if the written value is removed from sessionStorage', () => {
    setSessionStorageValue(key, newValue);
    removeSessionStorageItem(key);
    expect(getSessionStorageValue(key)).toBe(undefined);
  });
  it('return the default value if the value for the key is not found in sessionStorage', () => {
    expect(getSessionStorageValue(nonWritablekey, newValue)).toBe(newValue);
  });

  it('check typeof of return value sessionStorage', () => {
    setSessionStorageValue(key, newValue);
    expect(typeof getSessionStorageValue(key)).toBe('string');
  });

  it('getStorageValue not correct JSON', () => {
    const fakeLocalStorage = (function () {
      return {
        getItem: jest.fn().mockReturnValueOnce(notCorrectJSON)
      };
    })();

    Object.defineProperty(window, 'localStorage', {
      value: fakeLocalStorage
    });

    expect(getStorageValue(storage, key)).toEqual(notCorrectJSON);
  });
});
