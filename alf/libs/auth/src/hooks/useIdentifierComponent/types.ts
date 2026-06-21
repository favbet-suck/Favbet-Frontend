export type UseIdentifierComponent = {
  usernameType: 'text' | 'email';
  loginWithPhoneNumber: {
    supportedCountryCodes: string[];
    defaultCountryCode: string;
    isPhoneVerificationRequired: boolean;
  };
  usernameLabel: string;
  usernamePlaceholder: string;
  usernameRequired: boolean;
  usernameNativeRequired: boolean;
  usernameClassName: string;
  usernameWrapperClassName: string;
  size: string;
  inputClassName: string;
  inputLabelClassName: string;
  inputWrapperClassName: string;
  phoneComponentWrapperClassName: string;
  rememberMe: boolean;
  loginType: 'email' | 'phone';
  preventCodeChange?: boolean;
};

export type UseIdentifierComponentWithJSX = UseIdentifierComponent & {
  isJSX: boolean;
};

export type UseIdentifierComponentReturn = React.ReactNode | object[];

export type Phone = {
  number: string;
  code: string;
};

export type PhoneCode = {
  iso1Code: string;
};

export type ReferenceContextType = {
  phoneCodes: PhoneCode[];
};
