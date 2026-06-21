type PhoneNumber = {
  code: string;
  number: string;
};

type VerifyButtonProps = {
  errors: { phone?: string };
  allowedPhoneCodes: PhoneNumber[];
  userPhone?: string;
  inputPhone?: PhoneNumber;
  onCancel: () => void;
  onVerify: () => void;
  onSave: () => void;
  isVerifying: boolean;
  isPhoneSaving: boolean;
  phoneButton: object;
  editButtonProps?: object;
  hasTurnOffPhoneVerification: boolean;
  phoneError?: boolean;
  isLocked?: boolean;
  isAllowedPhoneCode?: boolean;
  isPhoneVerified: boolean;
  showVerifyButtonTillVerifiedStatus: boolean;
};

const isInputPhoneEmpty = (data: PhoneNumber | undefined) =>
  !data?.number.replace(data?.code, '');

export const useVerifyButtonComponent = ({
  errors = {},
  userPhone,
  inputPhone,
  onCancel,
  onVerify,
  onSave,
  isVerifying,
  isPhoneSaving,
  phoneButton,
  editButtonProps,
  hasTurnOffPhoneVerification,
  phoneError,
  isLocked,
  isAllowedPhoneCode,
  isPhoneVerified,
  showVerifyButtonTillVerifiedStatus
}: VerifyButtonProps) => {
  const isPhoneSaved = userPhone?.replace('+', '') === inputPhone?.number;
  const isVerification =
    (showVerifyButtonTillVerifiedStatus && !isPhoneVerified) ||
    (isPhoneSaved && hasTurnOffPhoneVerification) ||
    !userPhone;

  if (isVerifying) {
    return {
      ...phoneButton,
      value: 'phoneVerification.phone.button.edit',
      intent: 'secondary',
      onClick: onCancel,
      'data-role': 'phone-verification-btn-edit',
      disabled: isLocked,
      ...editButtonProps
    };
  }

  if (isVerification) {
    return {
      ...phoneButton,
      value: 'phoneVerification.phone.button.verify',
      onClick: onVerify,
      disabled:
        phoneError ||
        isLocked ||
        isInputPhoneEmpty(inputPhone) ||
        !isAllowedPhoneCode,
      processing: isPhoneSaving,
      'data-role': 'phone-verification-btn-verify'
    };
  }

  return {
    ...phoneButton,
    value: 'phoneVerification.phone.button.save',
    onClick: onSave,
    disabled: errors.phone,
    processing: isPhoneSaving,
    'data-role': 'phone-verification-btn-save'
  };
};
