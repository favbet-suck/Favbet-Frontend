import { act, renderHook } from '@testing-library/react';
import useSetBodyClass from './index';

describe('useSetBodyClass', () => {
  const TEST_CLASS = 'test-class';

  beforeEach(() => {
    document.body.className = '';
  });

  it('add class to body', () => {
    const { result } = renderHook(() => useSetBodyClass());

    act(() => {
      result.current.setBodyClass(TEST_CLASS);
    });

    expect(document.body.classList.contains(TEST_CLASS)).toBe(true);
  });

  it('remove class from body', () => {
    const { result } = renderHook(() => useSetBodyClass());

    act(() => {
      result.current.setBodyClass(TEST_CLASS);
    });

    act(() => {
      result.current.removeBodyClass(TEST_CLASS);
    });

    expect(document.body.classList.contains(TEST_CLASS)).toBe(false);
  });

  it('return true if class exists', () => {
    const { result } = renderHook(() => useSetBodyClass());

    act(() => {
      result.current.setBodyClass(TEST_CLASS);
    });

    const exists = result.current.isClassExist(TEST_CLASS);

    expect(exists).toBe(true);
  });

  it('return false if class does not exist', () => {
    const { result } = renderHook(() => useSetBodyClass());

    const exists = result.current.isClassExist(TEST_CLASS);

    expect(exists).toBe(false);
  });
});
