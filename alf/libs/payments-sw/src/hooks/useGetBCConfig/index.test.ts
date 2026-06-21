import { act, renderHook } from '@testing-library/react';
import { getBCConfig } from '../../api/config';
import { useGetBCConfig } from './index';

jest.mock('../../api/config', () => ({
  getBCConfig: jest.fn().mockImplementation(() => Promise.resolve(false))
}));

describe('useGetBCConfig', () => {
  it('should return bank card config', async () => {
    renderHook(() => useGetBCConfig());

    expect(getBCConfig).toHaveBeenCalled();

    await act(() => Promise.resolve());
  });

  it('should have default value of isBCConfigLoaded as false', async () => {
    const { result } = renderHook(() => useGetBCConfig());

    expect(result.current.isBCConfigLoaded).toBe(false);
  });

  it('should have isBCConfigLoaded as true after loading', async () => {
    const { result } = renderHook(() => useGetBCConfig());

    await act(() => Promise.resolve());

    expect(result.current.isBCConfigLoaded).toBe(true);
  });
});
