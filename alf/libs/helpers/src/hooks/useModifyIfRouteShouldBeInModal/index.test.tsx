import { renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms/src/store/siteSettings/context';
import { useURLParamsPrefix } from '../useURLParamsPrefix';
import { useModifyIfRouteShouldBeInModal } from '.';

jest.mock('../useURLParamsPrefix', () => ({
  useURLParamsPrefix: jest.fn(() => '?')
}));

const mockedUseURLParamsPrefix = jest.mocked(useURLParamsPrefix);

const testPath = '/some-path';
const contextWithEmptyRoutesAsModalOnly: unknown[] = [];
const contextWithTestPathInRoutesAsModalOnly = [
  { routesAsModalOnly: [testPath] }
];

describe('useModifyIfRouteShouldBeInModal', () => {
  it('should return a useCallback function', () => {
    const { result } = renderHook(() => useModifyIfRouteShouldBeInModal(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });
    expect(result.current).toBeInstanceOf(Function);
  });

  it('should return the same path if "routesAsModalOnly" is not present in SiteSettingsContext', () => {
    const { result } = renderHook(() => useModifyIfRouteShouldBeInModal(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={contextWithEmptyRoutesAsModalOnly}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });
    const modifiedPath = result.current(testPath);
    expect(modifiedPath).toBe(testPath);
  });

  it('should return the same path if "routesAsModalOnly" is present but not the same as path', () => {
    const { result } = renderHook(() => useModifyIfRouteShouldBeInModal(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider
          value={contextWithTestPathInRoutesAsModalOnly}
        >
          {children}
        </SiteSettingsContext.Provider>
      )
    });
    const path = '/some-other-path';
    const modifiedPath = result.current(path);
    expect(modifiedPath).toBe(path);
  });

  it('should return the same path if "routesAsModalOnly" is present but not starts from path', () => {
    const { result } = renderHook(() => useModifyIfRouteShouldBeInModal(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider
          value={contextWithTestPathInRoutesAsModalOnly}
        >
          {children}
        </SiteSettingsContext.Provider>
      )
    });
    const path = '/some-root-path/some-path';
    const modifiedPath = result.current(path);
    expect(modifiedPath).toBe(path);
  });

  it('should return modified path if "routesAsModalOnly" includes path to modify', () => {
    const { result } = renderHook(() => useModifyIfRouteShouldBeInModal(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider
          value={contextWithTestPathInRoutesAsModalOnly}
        >
          {children}
        </SiteSettingsContext.Provider>
      )
    });
    const modifiedPath = result.current(testPath);
    expect(modifiedPath).toBe('?page-in-modal=%2Fsome-path');
  });

  it('should return modified path and save the searchParams', () => {
    const { result } = renderHook(() => useModifyIfRouteShouldBeInModal(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider
          value={contextWithTestPathInRoutesAsModalOnly}
        >
          {children}
        </SiteSettingsContext.Provider>
      )
    });
    const path = '/some-path?search=param';
    const modifiedPath = result.current(path);
    expect(modifiedPath).toBe('?search=param&page-in-modal=%2Fsome-path');
  });

  it('should support hash prefix', () => {
    mockedUseURLParamsPrefix.mockReturnValue('#');
    const { result } = renderHook(() => useModifyIfRouteShouldBeInModal(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider
          value={contextWithTestPathInRoutesAsModalOnly}
        >
          {children}
        </SiteSettingsContext.Provider>
      )
    });
    const modifiedPath = result.current(testPath);
    expect(modifiedPath).toBe('#page-in-modal=%2Fsome-path');
    mockedUseURLParamsPrefix.mockReturnValue('?');
  });
});
