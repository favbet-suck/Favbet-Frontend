import { renderHook } from '@testing-library/react';
import {
  useCreateWindowChangeUrl,
  useDisableScrollRestore
} from '@namespace/common';
import { useWindowPurpose } from './index';

jest.mock('@namespace/common', () => ({
  useCreateWindowChangeUrl: jest.fn(),
  useDisableScrollRestore: jest.fn()
}));

describe('useWindowPurpose', () => {
  it('calls useCreateWindowChangeUrl and useDisableScrollRestore', () => {
    renderHook(() => useWindowPurpose());

    expect(useCreateWindowChangeUrl).toHaveBeenCalledTimes(1);
    expect(useDisableScrollRestore).toHaveBeenCalledTimes(1);
  });
});
