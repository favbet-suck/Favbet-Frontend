import { waitFor } from '@testing-library/react';
import useDirty from './index';

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => {
    return {
      watch: jest.fn((data: string) => data)
    };
  })
}));

describe('forms/hooks/useDirty', () => {
  it('useDirty should return true and false', (done) => {
    const defaultValues = {
      test1: 'test1',
      test2: 'test2'
    };
    const fieldsList: Array<keyof typeof defaultValues> = ['test1'];
    const hook = global.renderHookWithProps({
      getHook: () => useDirty(defaultValues, fieldsList)
    });
    expect(hook.result.current).toBe(false);
    defaultValues.test1 = 'test';

    waitFor(() => {
      expect(hook.result.current).toBe(true);
      done();
    });
    hook.rerender({ defaultValues, fieldsList });
  });
});
