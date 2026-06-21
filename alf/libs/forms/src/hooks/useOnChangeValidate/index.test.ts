import * as hookFormMethods from 'react-hook-form';
import { UseFormReturn } from 'react-hook-form';
import useOnChangeValidate from './index';

describe('forms/hooks/useDynamicFields', () => {
  let watch: jest.Mock;
  let trigger: jest.Mock;
  let useFormContextMock: jest.SpyInstance;

  beforeEach(() => {
    watch = jest.fn((data) => data);
    trigger = jest.fn(() => Promise.resolve(true));
    useFormContextMock = jest
      .spyOn(hookFormMethods, 'useFormContext')
      .mockReturnValue({
        watch,
        trigger
      } as Partial<UseFormReturn> as UseFormReturn);
  });

  it('useDynamicFields should call trigger method', (done) => {
    global.renderHookWithProps({
      getHook: () =>
        useOnChangeValidate({ name: 'test', isOnChangeValidation: true })
    });
    expect(useFormContextMock).toHaveBeenCalledTimes(1);
    expect(watch).toHaveBeenCalledTimes(1);
    setTimeout(() => {
      expect(trigger).toHaveBeenCalledTimes(1);
      done();
    });
  });

  it('useDynamicFields should not call trigger', (done) => {
    global.renderHookWithProps({
      getHook: () =>
        useOnChangeValidate({ name: 'test', isOnChangeValidation: false })
    });
    setTimeout(() => {
      expect(trigger).toHaveBeenCalledTimes(0);
      done();
    });
  });
});
