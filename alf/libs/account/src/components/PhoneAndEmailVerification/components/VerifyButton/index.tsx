import { PhoneButton } from './PhoneButton';
import { PhoneNumber, VerifyButtonProps } from './types';

const isInputPhoneEmpty = (data: PhoneNumber | undefined) =>
  !data?.number.replace(data?.code ?? '', '');

export const VerifyButton = ({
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

  const phoneButtonProps = { ...phoneButton };

  if (isVerifying) {
    Object.assign(phoneButtonProps, {
      value: 'phoneVerification.phone.button.edit',
      intent: 'secondary',
      'data-role': 'phone-verification-btn-edit',
      onClick: onCancel,
      disabled: isLocked,
      ...editButtonProps
    });
  } else if (isVerification) {
    Object.assign(phoneButtonProps, {
      value: 'phoneVerification.phone.button.verify',
      onClick: onVerify,
      disabled:
        phoneError ||
        isLocked ||
        isInputPhoneEmpty(inputPhone) ||
        !isAllowedPhoneCode,
      processing: isPhoneSaving,
      'data-role': 'phone-verification-btn-verify'
    });
  } else {
    Object.assign(phoneButtonProps, {
      value: 'phoneVerification.phone.button.save',
      onClick: onSave,
      disabled: errors.phone,
      processing: isPhoneSaving,
      'data-role': 'phone-verification-btn-save'
    });
  }

  return <PhoneButton {...phoneButtonProps} />;
};
