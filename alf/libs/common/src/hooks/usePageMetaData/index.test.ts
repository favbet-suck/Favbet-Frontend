import React from 'react';
import { renderHook } from '@testing-library/react';
import { PageContext } from '@namespace/cms';
import { usePageMetaData } from './index';

const mockUseLocation = jest.fn();
const mockUseI18n = jest.fn();
const mockReplacePlaceholders = jest.fn();

jest.mock('@namespace/cms', () => ({
  PageContext: jest.requireActual('react').createContext(null)
}));

jest.mock('@namespace/i18n', () => ({
  replacePlaceholders: (...args: unknown[]) => mockReplacePlaceholders(...args),
  useI18n: () => mockUseI18n(),
  useLocation: () => mockUseLocation()
}));

describe('usePageMetaData', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLocation.mockReturnValue({ pathname: '/test/' });
    mockUseI18n.mockReturnValue({
      t: (key: string, _replacers?: unknown[], fallback?: string) =>
        typeof key === 'string' ? `t:${key}` : fallback
    });
  });

  it('uses seo template values when available', () => {
    const pageContextValue = {
      page: {
        seoTemplates: [
          {
            pageUrl: '/test',
            pageTitle: 'seo.title',
            metaDescription: 'seo.desc',
            robots: 'robots',
            canonicalTag: 'canonical'
          }
        ]
      },
      seoConfig: {}
    };

    const { result } = renderHook(() => usePageMetaData(), {
      wrapper: ({ children }) =>
        React.createElement(
          PageContext.Provider,
          { value: pageContextValue },
          children
        )
    });

    expect(result.current).toEqual({
      title: 't:seo.title',
      description: 't:seo.desc',
      robots: 'robots',
      canonical: 'canonical'
    });
  });

  it('falls back to page config and defaults', () => {
    mockUseLocation.mockReturnValue({ pathname: '/fallback/' });

    const pageContextValue = {
      page: {
        pageConfig: {
          pageTitle: 'Page Title'
        }
      },
      seoConfig: {}
    };

    const { result } = renderHook(() => usePageMetaData(), {
      wrapper: ({ children }) =>
        React.createElement(
          PageContext.Provider,
          { value: pageContextValue },
          children
        )
    });

    expect(result.current.title).toBe('Page Title');
    expect(result.current.description).toBe('t:page.defaultDescription');
  });
});
