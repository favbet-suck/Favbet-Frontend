export type PhoneNumber = {
  code: string;
  number: string;
};

export type VerifyButtonProps = {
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
