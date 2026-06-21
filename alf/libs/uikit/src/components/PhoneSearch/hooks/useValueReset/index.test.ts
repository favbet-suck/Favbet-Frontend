import { useValueReset } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: jest.fn((f) => f())
}));

describe('libs/uikit/src/components/PhoneSearch/hooks/useValueReset', () => {
  it('should not call onChange if valueProp.isoCode is empty', () => {
    const onChangeMock = jest.fn();
    const makeValueMock = jest.fn();
    global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useValueReset({
          onChange: onChangeMock,
          makeValue: makeValueMock,
          valueProp: { number: '', isoCode: '' },
          codesListItemsExists: true
        })
    });

    expect(onChangeMock).not.toHaveBeenCalled();
  });

  it('should not call onChange if valueProp.number is not empty', () => {
    const onChangeMock = jest.fn();
    const makeValueMock = jest.fn();
    global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useValueReset({
          onChange: onChangeMock,
          makeValue: makeValueMock,
          valueProp: { number: '123', isoCode: 'US' },
          codesListItemsExists: true
        })
    });

    expect(onChangeMock).not.toHaveBeenCalled();
  });

  it('should call makeValue with the correct arguments', () => {
    const onChangeMock = jest.fn();
    const makeValueMock = jest.fn().mockReturnValue('mockedValue');
    global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useValueReset({
          onChange: onChangeMock,
          makeValue: makeValueMock,
          valueProp: { number: '', isoCode: 'US' },
          codesListItemsExists: true
        })
    });

    expect(makeValueMock).toHaveBeenCalledWith(null, 'US');
  });

  it('should trigger useEffect when valueProp.isoCode changes', () => {
    const onChangeMock = jest.fn();
    const makeValueMock = jest.fn();
    const { rerender } = global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useValueReset({
          onChange: onChangeMock,
          makeValue: makeValueMock,
          valueProp: { number: '', isoCode: 'UA' },
          codesListItemsExists: true
        })
    });

    expect(onChangeMock).toHaveBeenCalledTimes(1);

    rerender({ valueProp: { number: '', isoCode: 'US' } });

    expect(onChangeMock).toHaveBeenCalledTimes(2);
  });
});
