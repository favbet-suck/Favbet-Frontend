import { RefObject, UIEvent, useCallback, useEffect, useState } from 'react';
import { useScrollWithShadow } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useCallback: jest.fn(),
  useEffect: jest.fn(),
  useState: jest.fn()
}));

const mockUseCallback = useCallback as jest.MockedFunction<typeof useCallback>;
const mockUseEffect = useEffect as jest.MockedFunction<typeof useEffect>;
const mockUseState = useState as jest.MockedFunction<typeof useState>;

describe('cookie-management/hooks/useScrollWithShadow', () => {
  let mockSetScrollTop: jest.Mock;
  let mockSetScrollHeight: jest.Mock;
  let mockSetClientHeight: jest.Mock;
  let mockRef: RefObject<HTMLElement | null>;

  beforeEach(() => {
    jest.clearAllMocks();

    mockSetScrollTop = jest.fn();
    mockSetScrollHeight = jest.fn();
    mockSetClientHeight = jest.fn();

    mockRef = {
      current: {
        scrollTop: 0,
        scrollHeight: 100,
        clientHeight: 50
      }
    } as RefObject<HTMLElement | null>;

    mockUseEffect.mockImplementation((effect) => {
      effect();
    });

    mockUseCallback.mockImplementation((callback) => callback);
  });

  it('should return shadow bottom when at top of scrollable content', () => {
    mockUseState
      .mockReturnValueOnce([0, mockSetScrollTop])
      .mockReturnValueOnce([100, mockSetScrollHeight])
      .mockReturnValueOnce([50, mockSetClientHeight]);

    const mockEvent = {
      currentTarget: {
        scrollTop: 0,
        scrollHeight: 100,
        clientHeight: 50
      }
    } as UIEvent<HTMLElement>;

    const result = global.renderHookWithProps({
      providers: [],
      getHook: () => useScrollWithShadow(mockRef)
    });

    result.result.current.onScrollHandler(mockEvent);

    expect(result.result.current.shadowTop).toBe(false);
    expect(result.result.current.shadowBottom).toBe(true);
  });

  it('should return both shadows when scrolling in middle', () => {
    mockUseState
      .mockReturnValueOnce([25, mockSetScrollTop])
      .mockReturnValueOnce([100, mockSetScrollHeight])
      .mockReturnValueOnce([50, mockSetClientHeight]);

    const mockEvent = {
      currentTarget: {
        scrollTop: 25,
        scrollHeight: 100,
        clientHeight: 50
      }
    } as UIEvent<HTMLElement>;

    const result = global.renderHookWithProps({
      providers: [],
      getHook: () => useScrollWithShadow(mockRef)
    });

    result.result.current.onScrollHandler(mockEvent);

    expect(result.result.current.shadowTop).toBe(true);
    expect(result.result.current.shadowBottom).toBe(true);
  });

  it('should return shadow top when at bottom of scrollable content', () => {
    mockUseState
      .mockReturnValueOnce([49.5, mockSetScrollTop])
      .mockReturnValueOnce([100, mockSetScrollHeight])
      .mockReturnValueOnce([50, mockSetClientHeight]);

    const mockEvent = {
      currentTarget: {
        scrollTop: 49.5,
        scrollHeight: 100,
        clientHeight: 50
      }
    } as UIEvent<HTMLElement>;

    const result = global.renderHookWithProps({
      providers: [],
      getHook: () => useScrollWithShadow(mockRef)
    });

    result.result.current.onScrollHandler(mockEvent);

    expect(result.result.current.shadowTop).toBe(true);
    expect(result.result.current.shadowBottom).toBe(false);
  });
});
