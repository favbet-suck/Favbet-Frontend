import React from 'react';
import { renderHook } from '@testing-library/react';
import { PageContext } from '@namespace/cms';
import { useColorScheme } from '@namespace/themes';
import { usePageBackground } from './index';

type PageContextValue = {
  page: {
    pageConfig?: {
      backgroundColor?: string;
      backgroundImage?: string;
    };
  };
};

jest.mock('@namespace/cms', () => {
  const ReactActual = jest.requireActual<typeof import('react')>('react');

  const MockPageContext = ReactActual.createContext<PageContextValue>({
    page: { pageConfig: {} }
  });

  return { PageContext: MockPageContext };
});

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn()
}));

const useColorSchemeMocked = useColorScheme as unknown as jest.Mock;

const makeWrapper =
  (value: PageContextValue): React.FC<React.PropsWithChildren> =>
  ({ children }) =>
    React.createElement(PageContext.Provider, { value }, children);

describe('usePageBackground', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    document.body.style.cssText = '';
    useColorSchemeMocked.mockReturnValue({ isDarkModeEnabled: false });
  });

  it('sets background-image and background-color when both provided', () => {
    const wrapper = makeWrapper({
      page: {
        pageConfig: {
          backgroundColor: '#fff',
          backgroundImage: 'https://img.test/bg.png'
        }
      }
    });

    renderHook(() => usePageBackground(), { wrapper });

    expect(document.body.style.backgroundImage).toBe(
      'url(https://img.test/bg.png)'
    );
    expect(document.body.style.backgroundColor).toBe('rgb(255, 255, 255)');
  });

  it('sets only background-image when only backgroundImage provided', () => {
    const wrapper = makeWrapper({
      page: {
        pageConfig: {
          backgroundImage: 'https://img.test/bg.png'
        }
      }
    });

    renderHook(() => usePageBackground(), { wrapper });

    expect(document.body.style.backgroundImage).toBe(
      'url(https://img.test/bg.png)'
    );
    expect(document.body.style.backgroundColor).toBe('');
  });

  it('sets only background-color when only backgroundColor provided', () => {
    const wrapper = makeWrapper({
      page: {
        pageConfig: {
          backgroundColor: '#000'
        }
      }
    });

    renderHook(() => usePageBackground(), { wrapper });

    expect(document.body.style.backgroundImage).toBe('');
    expect(document.body.style.backgroundColor).toBe('rgb(0, 0, 0)');
  });

  it('removes background when no backgroundColor and no backgroundImage', () => {
    const removeSpy = jest.spyOn(document.body.style, 'removeProperty');

    const wrapper = makeWrapper({
      page: {
        pageConfig: {}
      }
    });

    renderHook(() => usePageBackground(), { wrapper });

    expect(removeSpy).toHaveBeenCalledWith('background');

    removeSpy.mockRestore();
  });

  it('re-runs effect when isDarkModeEnabled changes', () => {
    const wrapper = makeWrapper({
      page: {
        pageConfig: {
          backgroundColor: '#fff'
        }
      }
    });

    useColorSchemeMocked.mockReturnValueOnce({ isDarkModeEnabled: false });

    const { rerender } = renderHook(() => usePageBackground(), { wrapper });

    expect(document.body.style.backgroundColor).toBe('rgb(255, 255, 255)');

    useColorSchemeMocked.mockReturnValueOnce({ isDarkModeEnabled: true });

    rerender();

    expect(document.body.style.backgroundColor).toBe('rgb(255, 255, 255)');
  });
});
