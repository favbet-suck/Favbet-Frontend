import useFormMethods from './index';

jest.mock('react-hook-form', () => ({
  useForm: jest.fn(() => ({
    name: 'test',
    setError: jest.fn(),
    setValue: jest.fn(),
    clearErrors: jest.fn()
  }))
}));

type MockResult = {
  name: string;
  setError: jest.Mock;
  setValue: jest.Mock;
  clearErrors: jest.Mock;
};

describe('forms/hooks/useFormMethods', () => {
  it('should return form methods', () => {
    const { result } = global.renderHookWithProps({
      getHook: () => useFormMethods()
    });

    const { name, setError, setValue } =
      result.current as unknown as MockResult;

    expect(name).toEqual('test');
    expect(typeof setError).toBe('function');
    expect(typeof setValue).toBe('function');
  });

  it('should work with default config', () => {
    const { result } = global.renderHookWithProps({
      getHook: () => useFormMethods()
    });

    expect((result.current as unknown as MockResult).name).toEqual('test');
  });
});
