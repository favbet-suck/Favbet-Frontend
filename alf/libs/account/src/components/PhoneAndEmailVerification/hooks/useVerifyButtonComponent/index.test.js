import { phoneFormField } from '../../../../utils/phoneFormField';
import { useVerifyButtonComponent } from '.';

describe('libs/account/src/components/PhoneAndEmailVerification/hooks/useVerifyButtonComponent', () => {
  const baseProps = {
    phoneCodes: [{ phoneCode: '123', iso1Code: 'TEST' }],
    phoneFormField,
    userPhone: '+1234567890',
    inputPhone: { number: '1234567890', code: '123' },
    onCancel: jest.fn(),
    onVerify: jest.fn(),
    onSave: jest.fn(),
    isVerifying: false,
    isPhoneSaving: false,
    phoneButton: { className: 'btn' },
    editButtonProps: { className: 'edit-btn' },
    hasTurnOffPhoneVerification: true,
    phoneError: false,
    isLocked: false
  };

  it('returns button with "verify" title when phone is saved and verification is disabled', () => {
    const { value: result } = useVerifyButtonComponent(baseProps);
    const expected = 'phoneVerification.phone.button.verify';

    expect(result).toBe(expected);
  });

  it('returns verification button when phone is saved and verification is disabled', () => {
    const { onClick: result } = useVerifyButtonComponent(baseProps);
    const expected = baseProps.onVerify;

    expect(result).toBe(expected);
  });

  it('returns save button when phone is not saved', () => {
    const props = {
      ...baseProps,
      inputPhone: { number: '0987654321' }
    };
    const { value: result } = useVerifyButtonComponent(props);
    const expected = 'phoneVerification.phone.button.save';

    expect(result).toBe(expected);
  });

  it('returns save button when phone is empty', () => {
    const props = {
      ...baseProps,
      inputPhone: { number: '' }
    };
    const { value: result } = useVerifyButtonComponent(props);
    const expected = 'phoneVerification.phone.button.save';

    expect(result).toBe(expected);
  });

  it('returns disabled save button when user phone is empty', () => {
    const props = {
      ...baseProps,
      userPhone: '',
      inputPhone: { number: '123', code: '123' }
    };
    const { disabled: result } = useVerifyButtonComponent(props);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('returns edit button when isVerifying is true', () => {
    const props = {
      ...baseProps,
      isVerifying: true
    };
    const { value: result } = useVerifyButtonComponent(props);
    const expected = 'phoneVerification.phone.button.edit';

    expect(result).toBe(expected);
  });
});
