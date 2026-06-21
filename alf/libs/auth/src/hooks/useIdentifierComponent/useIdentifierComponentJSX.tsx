import { useMemo, useRef } from 'react';
import {
  usePhoneCode,
  useReferenceState,
  useReferenceStore
} from '@namespace/common';
import {
  EmailInputField,
  FORM_VALIDATION_TYPES,
  RegPhoneField,
  useStrictPhoneCodeChange
} from '@namespace/forms';
import { PhoneInfoMessage } from '../../components/LoginStepper/components/Welcome/components/PhoneInfoMessage';
import { Phone, PhoneCode, UseIdentifierComponent } from './types';

const numberWithoutCode = (phone: Phone) =>
  phone.number.replace(phone.code, '');
const phoneWithCodeValidator = (v: Phone) => ({
  ...v,
  number: numberWithoutCode(v)
});
const makePhoneValidatorCacheKey = ({ number = '' }) => number;

export const useIdentifierComponentJSX = ({
  usernameType,
  loginWithPhoneNumber,
  usernameLabel,
  usernamePlaceholder,
  usernameRequired,
  usernameNativeRequired,
  usernameClassName,
  usernameWrapperClassName,
  size,
  phoneComponentWrapperClassName,
  inputClassName,
  inputLabelClassName,
  inputWrapperClassName,
  rememberMe,
  loginType,
  preventCodeChange
}: UseIdentifierComponent) => {
  const phoneCodes = useReferenceStore('phoneCodes') as PhoneCode[];
  const phoneValidationCache = useRef({});
  const inputRef = useRef(null);

  useReferenceState();

  const {
    supportedCountryCodes,
    defaultCountryCode,
    isPhoneVerificationRequired
  } = loginWithPhoneNumber ?? {};

  const defaultPhoneCode = usePhoneCode(defaultCountryCode);
  const strictPhoneCodeChange = useStrictPhoneCodeChange({
    inputRef
  });

  const dynamicPhoneValues = useMemo(
    () => ({
      phone: {
        isoCode: defaultCountryCode,
        code: defaultPhoneCode,
        number: defaultPhoneCode
      }
    }),
    [defaultCountryCode, defaultPhoneCode]
  );

  let supportedPhoneCodes = phoneCodes;

  if (supportedCountryCodes?.length) {
    supportedPhoneCodes =
      phoneCodes.filter(({ iso1Code }) =>
        supportedCountryCodes.includes(iso1Code)
      ) || phoneCodes;
  }

  const defaultEmailValidation = {
    type: FORM_VALIDATION_TYPES.EMAIL,
    parameters: ['register.error.emailValidation']
  };

  const phoneComponent = (
    <RegPhoneField
      name="phone"
      label="web.login.phone.phoneinput"
      data-role="login-page-phone-input"
      size={size}
      inputRef={inputRef}
      validationTypes={[
        {
          type: FORM_VALIDATION_TYPES.PHONE_WITH_CODE,
          parameters: [
            phoneWithCodeValidator,
            {
              cache: phoneValidationCache.current,
              generateCacheKey: makePhoneValidatorCacheKey
            },
            {
              allowedCodes: [defaultPhoneCode],
              allowedCodesMessage: 'web.login.phone.errorwrongcountry'
            }
          ]
        }
      ]}
      phoneCodes={supportedPhoneCodes}
      onClick={preventCodeChange && strictPhoneCodeChange.onClick}
      onKeyDown={preventCodeChange && strictPhoneCodeChange.onKeyDown}
      beforeMaskedValueChange={
        preventCodeChange &&
        supportedPhoneCodes.length &&
        strictPhoneCodeChange.onBeforeMaskedValueChange
      }
      formProps={{ dynamicValues: dynamicPhoneValues }}
      infoMessage={isPhoneVerificationRequired ? <PhoneInfoMessage /> : null}
      classNames={{ wrapperClassName: phoneComponentWrapperClassName }}
    />
  );

  const emailComponent = (
    <EmailInputField
      inputType={usernameType === 'email' ? 'email' : 'text'}
      data-role="login-page-login-input"
      name="email"
      label={usernameLabel}
      placeholder={usernamePlaceholder}
      required={usernameNativeRequired}
      classNames={{
        inputClassName: `${inputClassName} ${usernameClassName}`,
        labelClassName: inputLabelClassName,
        wrapperClassName: `${inputWrapperClassName} ${usernameWrapperClassName}`
      }}
      size={size}
      validationTypes={
        usernameRequired
          ? [FORM_VALIDATION_TYPES.REQUIRED, defaultEmailValidation]
          : [defaultEmailValidation]
      }
      autoComplete={rememberMe ? 'on' : 'off'}
      isClearErrorsOnChange={true}
    />
  );

  return loginType === 'phone' ? phoneComponent : emailComponent;
};
