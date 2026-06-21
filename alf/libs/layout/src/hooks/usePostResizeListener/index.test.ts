import { renderHook } from '@testing-library/react';
import { getCookie } from '@namespace/helpers';
import { usePostResizeListener } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getCookie: jest.fn(),
  COOKIES_KEYS: {
    NATIVE_APP: 'native_app'
  }
}));

let mockObserve: jest.Mock;
let mockUnobserve: jest.Mock;

jest.mock('resize-observer-polyfill', () => {
  mockObserve = jest.fn();
  mockUnobserve = jest.fn();

  return jest.fn().mockImplementation(() => ({
    observe: mockObserve,
    unobserve: mockUnobserve,
    disconnect: jest.fn()
  }));
});

describe('usePostResizeListener', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('observe and un-observe the element when native app cookie is present', () => {
    (getCookie as jest.Mock).mockReturnValue('true');
    const el = document.createElement('div');

    const { unmount } = renderHook(() => usePostResizeListener(el));

    expect(mockObserve).toHaveBeenCalledWith(el);

    unmount();

    expect(mockUnobserve).toHaveBeenCalledWith(el);
  });

  it('does not observe if native app cookie is missing', () => {
    (getCookie as jest.Mock).mockReturnValue('');
    const el = document.createElement('div');

    renderHook(() => usePostResizeListener(el));

    expect(mockObserve).not.toHaveBeenCalled();
    expect(mockUnobserve).not.toHaveBeenCalled();
  });
});
