import { renderHook } from '@testing-library/react';
import { usePhoneCode } from './index';

const mockUseReferenceStore = jest.fn();

jest.mock('../../store/reference', () => ({
  useReferenceStore: (...args: unknown[]) => mockUseReferenceStore(...args)
}));

describe('usePhoneCode', () => {
  it('returns phone code by iso code', () => {
    mockUseReferenceStore.mockReturnValue([
      { iso1Code: 'UA', phoneCode: '380' },
      { iso1Code: 'US', phoneCode: '1' }
    ]);

    const { result } = renderHook(() => usePhoneCode('US'));

    expect(result.current).toBe('1');
  });
});
