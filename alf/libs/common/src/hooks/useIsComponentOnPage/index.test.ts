import React from 'react';
import { renderHook } from '@testing-library/react';
import { PageContext } from '@namespace/cms';
import { useIsComponentOnPage } from './index';

jest.mock('@namespace/cms', () => ({
  PageContext: jest.requireActual('react').createContext(null)
}));

describe('useIsComponentOnPage', () => {
  it('returns true when component exists', () => {
    const contextValue = {
      page: {
        components: {
          one: { type: 'banner' }
        }
      }
    };

    const { result } = renderHook(() => useIsComponentOnPage('banner'), {
      wrapper: ({ children }) =>
        React.createElement(
          PageContext.Provider,
          { value: contextValue },
          children
        )
    });

    expect(result.current).toBe(true);
  });

  it('returns false when context is missing', () => {
    const { result } = renderHook(() => useIsComponentOnPage('banner'));

    expect(result.current).toBe(false);
  });
});
