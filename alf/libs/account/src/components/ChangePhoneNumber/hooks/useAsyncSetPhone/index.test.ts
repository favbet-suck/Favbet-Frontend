import { phoneFormField } from '../../../../utils/phoneFormField';
import { useAsyncSetPhone } from '.';

describe('useAsyncSetPhone', () => {
  const mockSetValue = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should not call setValue if isPasswordSkipped is false', () => {
    global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useAsyncSetPhone({
          isPasswordSkipped: false,
          phoneCodes: [{ code: 'UA', phoneCode: '380' }],
          currentPhoneCode: '380',
          setValue: mockSetValue,
          watchPhone: { number: '' }
        })
    });

    expect(mockSetValue).not.toHaveBeenCalled();
  });

  it('should call setValue if isPasswordSkipped is true and watchPhone differs', () => {
    const phoneCodes = [{ code: 'UA', phoneCode: '380' }];
    const currentPhoneCode = '380';
    const formFieldPhone = phoneFormField(phoneCodes, currentPhoneCode);

    global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useAsyncSetPhone({
          isPasswordSkipped: true,
          phoneCodes,
          currentPhoneCode,
          setValue: mockSetValue,
          watchPhone: { number: '99999' }
        })
    });

    expect(mockSetValue).toHaveBeenCalledWith('phone', formFieldPhone);
  });

  it('should not call setValue if watchPhone is equal to formFieldPhone', () => {
    global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useAsyncSetPhone({
          isPasswordSkipped: true,
          phoneCodes: [{ code: 'UA', phoneCode: '380' }],
          currentPhoneCode: '380',
          setValue: mockSetValue,
          watchPhone: { number: '380', code: '380', isoCode: '' }
        })
    });

    expect(mockSetValue).not.toHaveBeenCalled();
  });
});
