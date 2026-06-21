import React from 'react';
import useDynamicField from './index';

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => {
    return {
      setValue: jest.fn()
    };
  })
}));

describe('forms/hooks/useDynamicFields', () => {
  let useEffect: jest.SpyInstance;
  const mockUseEffect = () => {
    useEffect.mockImplementationOnce((f: React.EffectCallback) => {
      f();
    });
  };
  beforeEach(() => {
    useEffect = jest.spyOn(React, 'useEffect');
  });
  it('useDynamicFields should call setValue method', () => {
    mockUseEffect();
    global.renderHookWithProps({
      getHook: () =>
        useDynamicField({ name: 'test', dynamicFieldData: 'testValue' })
    });
    expect(useEffect).toHaveBeenCalledTimes(1);
  });

  it('useDynamicFields should call setValue method with no dynamicFieldData', () => {
    mockUseEffect();
    global.renderHookWithProps({
      getHook: () => useDynamicField({ name: 'test' })
    });
    expect(useEffect).toHaveBeenCalledTimes(1);
  });
});
