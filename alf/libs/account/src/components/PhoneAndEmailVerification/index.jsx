import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { isEqual } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { getCountryByPhoneNumber, useReferenceStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  FormHelpText,
  InputField,
  useFormMethods,
  useStrictPhoneCodeChange
} from '@namespace/forms';
import Button from '@namespace/forms/src/common/Button';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import { useUpdatePhoneNumber2 } from '@namespace/user';
import { useAccountStatuses, useUserStore } from '@namespace/user/src/store';
import TextWithDuration from '../../common/HelpText';
import { ERROR_TYPES } from '../../constants';
import usePhoneVerification from '../../hooks/usePhoneVerification';
import { phoneFormField, withPlusPrefix } from '../../utils/phoneFormField';
import { EmailForm } from './components/EmailForm';
import { PhoneInputGroup } from './components/PhoneInputGroup';
import useEmailFormComponent from './hooks/useEmailFormComponent';
import { useVerifyButtonComponent } from './hooks/useVerifyButtonComponent';
import { makeHandlePhoneKeyDown } from './utils/makeHandlePhoneKeyDown';
import { makeHandleVerify } from './utils/makeHandleVerify';
import LockedText from './LockedText';

import styles from './index.module.css';

const DEFAULT_MASK_CHAR = '_';

const AVAILABLE_VERIFICATION_TYPES = {
  PHONE: 'phone',
  EMAIL: 'email'
};

const PhoneAndEmailVerification = ({
  // TODO: migrate the whole component to JSX and get rif of this prop as useless
  gradualMigrationToJSX = false,
  classNames = {},
  hasTurnOffPhoneVerification = true,
  hidePhoneSubmitButton,
  minNumberLength,
  phoneValidator,
  regPhoneProps = {},
  buttonProps = {},
  hintProps = {},
  disableEditVerifiedPhone = false,
  editButtonProps = {},
  phoneVerificationButtonProps = {},
  textWithDurationProps = {},
  mainInputFieldSettings = {},
  verifiedPhoneEditButton,
  defaultPhoneCode: defaultPhoneCodeProp,
  resetOnNotAllowedPhoneCode = false,
  showVerifyButtonTillVerifiedStatus = false,
  enablePreSaveOnPureVerification = false,
  enableStrictCodeChange = false,
  validationMap = {},
  emailFormProps = {},
  isDisplayVerificationEmailButton = true
}) => {
  const inputRef = useRef(null);
  const { PhoneAndEmailVerification: PartnerPhoneAndEmailVerification } =
    useThemeComponents();
  const otherSettings = useOtherSettings();
  const {
    availableProfileDataVerificationsTypes = [
      AVAILABLE_VERIFICATION_TYPES.PHONE,
      AVAILABLE_VERIFICATION_TYPES.EMAIL
    ]
  } = otherSettings || {};
  const [isCodeSend, setIsCodeSend] = useState(false);

  const SHOW_PHONE_VERIFICATION =
    availableProfileDataVerificationsTypes.includes(
      AVAILABLE_VERIFICATION_TYPES.PHONE
    );
  const SHOW_EMAIL_VERIFICATION =
    availableProfileDataVerificationsTypes.includes(
      AVAILABLE_VERIFICATION_TYPES.EMAIL
    );
  const { t } = useI18n();
  const { push } = useHistory();
  const phoneCodes = useReferenceStore('phoneCodes');

  const { changePhoneNumber } = useGeneralRoutes();
  const { successNotification, errorNotification } = useNotifications();
  const {
    phoneNumber: userPhoneNumber,
    email,
    countryId
  } = useUserStore(['phoneNumber', 'email', 'countryId']);

  const { isPhoneVerified } = useAccountStatuses();
  const {
    updatePhone,
    isFetching: isPhoneSaving,
    isPhoneDuplicateError
  } = useUpdatePhoneNumber2();
  const phoneVerification = usePhoneVerification();
  const strictPhoneCodeChange = useStrictPhoneCodeChange({
    inputRef
  });

  const phoneNumber =
    userPhoneNumber ||
    (defaultPhoneCodeProp && withPlusPrefix(defaultPhoneCodeProp));

  const {
    verify,
    confirm,
    cancel,
    verificationData,
    isVerificationTimeout,
    isVerifying,
    isLocked,
    isLockTimeout,
    verifyTime,
    lockedTime
  } = phoneVerification;
  const {
    formWrapperClassName = '',
    inputWrapClassName = '',
    buttonClassName = '',
    helpTextClassName = ''
  } = classNames;

  const { error = {}, locked = {} } = verificationData;
  const { reason, type: errorType } = error;

  const methods = useFormMethods({
    defaultValues: {
      ...(SHOW_PHONE_VERIFICATION && {
        phone: phoneFormField(phoneCodes, phoneNumber),
        code: ''
      }),
      ...(SHOW_EMAIL_VERIFICATION && {
        email
      })
    }
  });

  const {
    getValues,
    setError,
    formState: { errors },
    clearErrors,
    reset,
    watch,
    setValue,
    trigger
  } = methods;
  const watchPhone = watch('phone');
  const watchCode = watch('code');
  const watchEmail = watch('email', email);

  const { element: emailFormComponent } = useEmailFormComponent({
    classNames: {
      inputWrapClassName,
      buttonClassName
    },
    buttonProps,
    hintProps,
    isEmailSaved: Boolean(email),
    email: watchEmail
  });

  const phoneButton = {
    type: FORM_COMPONENTS_TYPES.BUTTON,
    classNames: { className: clsx(styles.phoneButton, buttonClassName) },
    size: 'l',
    intent: 'primary',
    actionType: 'color1',
    ...buttonProps
  };

  const handleVerify = useCallback(async () => {
    if (isCodeSend) {
      return;
    }
    setIsCodeSend(true);

    await asyncAttempt(makeHandleVerify, {
      watchPhone,
      userPhoneNumber,
      enablePreSaveOnPureVerification,
      updatePhone,
      isPhoneDuplicateError,
      clearErrors,
      verify,
      onError: (
        errorMessageKey = 'web.phoneVerification.phone.error.duplicate'
      ) => errorNotification(t(errorMessageKey))
    });

    setIsCodeSend(false);
  }, [
    isCodeSend,
    watchPhone,
    userPhoneNumber,
    enablePreSaveOnPureVerification,
    updatePhone,
    isPhoneDuplicateError,
    clearErrors,
    verify,
    errorNotification,
    t
  ]);

  const handleSave = useCallback(() => {
    const data = getValues();
    logAction(LOG_ACTIONS.ENTER_CUSTOMER_DATA);
    return updatePhone(withPlusPrefix(data.phone.number))
      .then(() =>
        successNotification(t('phoneVerification.phone.message.saved'))
      )
      .catch(({ errorCode = 'accounting_error_6' }) =>
        errorNotification(t(`accountingMessages.${errorCode}`))
      );
  }, [updatePhone, successNotification, errorNotification, t, getValues]);

  const handlePhoneKeyDown = makeHandlePhoneKeyDown({
    preventCodeChange: regPhoneProps.preventCodeChange,
    currentPhoneCode: watchPhone?.code
  });

  const defaultPhoneCode = phoneCodes.find(
    ({ iso1Code }) => iso1Code === countryId
  );

  const isAllowedPhoneCode = Boolean(
    getCountryByPhoneNumber(
      regPhoneProps.phoneCodes ?? phoneCodes,
      watchPhone?.code
    )
  );

  const verifyButtonComponent = useVerifyButtonComponent({
    showVerifyButtonTillVerifiedStatus,
    errors,
    isVerifying,
    phoneButton,
    editButtonProps,
    isLocked: isLocked || isCodeSend,
    isAllowedPhoneCode,
    phoneFormField,
    isPhoneSaving,
    isPhoneVerified,
    hasTurnOffPhoneVerification,
    userPhone: userPhoneNumber,
    inputPhone: watchPhone,
    email: watchEmail,
    phoneError: errors.phone,
    onCancel: cancel,
    onVerify: handleVerify,
    onSave: handleSave
  });

  useEffect(() => {
    setValue('email', email);
  }, [email, setValue]);

  useEffect(() => {
    if (reason) {
      setError(
        errorType === ERROR_TYPES.CONFIRM ? 'code' : 'phone',
        'manual',
        /* TODO: findout is there case when a "reason" can be object */
        `accountingMessages.phoneVerification.${reason?.reason || reason}`
      );
    }
  }, [error, setError]);

  useEffect(() => {
    if (SHOW_PHONE_VERIFICATION) {
      const formFieldPhone = phoneFormField(phoneCodes, phoneNumber);

      if (watchPhone && !isEqual(watchPhone, formFieldPhone)) {
        setValue('phone', formFieldPhone);
      }
    }
  }, [phoneNumber, SHOW_PHONE_VERIFICATION]);

  useEffect(() => {
    setIsCodeSend(false);
  }, [isLockTimeout]);

  const handleResend = useCallback(() => {
    const { phone } = getValues();

    clearErrors();
    reset({ phone, code: '' });

    return verify({ phoneNumber: phone?.number });
  }, [verify, getValues, clearErrors, reset]);

  const handleCodeSubmit = useCallback(() => {
    const isValid = trigger('code');
    if (!isValid) {
      return;
    }

    const {
      code,
      phone: { number }
    } = getValues();

    confirm({ code, phone: number });
  }, [trigger, getValues, confirm]);

  const submit = useCallback(
    (data) => {
      const {
        code,
        phone: { number }
      } = data;

      return SHOW_PHONE_VERIFICATION ? confirm({ code, phone: number }) : null;
    },
    [confirm, SHOW_PHONE_VERIFICATION]
  );

  const dynamicValues = useMemo(
    () => ({
      phone: phoneFormField(
        phoneCodes,
        phoneNumber ||
          (defaultPhoneCode?.phoneCode ? `+${defaultPhoneCode.phoneCode}` : '')
      )
    }),
    [phoneCodes, phoneNumber, defaultPhoneCode]
  );

  const handleNotAllowedCodeClick = useCallback(() => {
    const defaultPhone = phoneFormField(
      phoneCodes,
      withPlusPrefix(defaultPhoneCodeProp)
    );

    setValue('phone', defaultPhone);
  }, [defaultPhoneCodeProp, phoneCodes, setValue]);

  const shouldShowVerifyButton = !isPhoneVerified && !hidePhoneSubmitButton;
  const shouldShowVerifyPhoneEditButton =
    isPhoneVerified && verifiedPhoneEditButton
      ? {
          ...phoneButton,
          ...verifiedPhoneEditButton
        }
      : {};
  const shouldShowChangePhoneIcon =
    isPhoneVerified && !hidePhoneSubmitButton && !disableEditVerifiedPhone;

  const ChangePhoneIcon = (
    <Icon
      onClick={() => push(changePhoneNumber)}
      className={styles.changePhoneIcon}
      name="icons/general/action/edit"
      color="input_txt"
      size="s"
    />
  );

  const regPhoneValidationTypes = phoneValidator
    ? [phoneValidator]
    : [FORM_VALIDATION_TYPES.REQUIRED, FORM_VALIDATION_TYPES.PHONE_ONLY_NUMBER];

  const customRegPhoneProps = {
    name: 'phone',
    minNumberLength,
    disabled:
      (isPhoneVerified && disableEditVerifiedPhone) ||
      isLocked ||
      hidePhoneSubmitButton,
    formProps: {
      dynamicValues,
      ...regPhoneProps.formProps
    },
    inputRef,
    inputSize: 's',
    intent: 'default',
    'data-role': 'phone-verification',
    onKeyDown: enableStrictCodeChange
      ? strictPhoneCodeChange.onKeyDown
      : handlePhoneKeyDown,
    onClick:
      (enableStrictCodeChange && strictPhoneCodeChange.onClick) ||
      (resetOnNotAllowedPhoneCode &&
        !isAllowedPhoneCode &&
        handleNotAllowedCodeClick) ||
      undefined,
    beforeMaskedValueChange:
      enableStrictCodeChange && strictPhoneCodeChange.onBeforeMaskedValueChange,
    classNames: { containerClassName: styles.phoneInput, buttonClassName },
    ...(shouldShowChangePhoneIcon && {
      icon: ChangePhoneIcon
    })
  };

  const basePhoneInputGroupProps = {
    name: 'phoneVerification',
    label: 'phoneVerification.phone.label',
    classNames: { labelClassName: clsx([styles.label, classNames.phoneLabel]) },
    'data-role': 'phone-verification'
  };

  const baseVerificationCodeInputProps = {
    label: 'phoneVerification.code.label',
    mask: '99999',
    name: 'code',
    'data-role': 'phone-verification-code',
    isOnChangeValidation: false,
    isClearErrorsOnChange: true,
    classNames: {
      wrapperClassName: styles.codeInputWrap,
      inputClassName: styles.input
    },
    maskChar: DEFAULT_MASK_CHAR,
    disabled: isVerificationTimeout || isLocked,
    validationTypes: [
      FORM_VALIDATION_TYPES.REQUIRED,
      {
        type: FORM_VALIDATION_TYPES.CODE_VALIDATOR,
        parameters: [undefined, DEFAULT_MASK_CHAR]
      }
    ]
  };

  const VerifSubmitButton = isVerificationTimeout ? (
    <Button
      value="phoneVerification.code.button.resend"
      disabled={isLocked}
      onClick={handleResend}
      classNames={{ className: styles.button }}
      data-role="phone-verification-btn-resend"
      {...phoneVerificationButtonProps}
    />
  ) : (
    <Button
      value="phoneVerification.code.button.submit"
      disabled={
        watchCode?.replaceAll(DEFAULT_MASK_CHAR, '').length < 3 || isLocked
      }
      onClick={handleCodeSubmit}
      classNames={{ className: styles.button }}
      data-role="phone-verification-btn-submit"
      {...phoneVerificationButtonProps}
    />
  );

  if (gradualMigrationToJSX && SHOW_EMAIL_VERIFICATION) {
    return (
      <FormBuilder
        formMethods={methods}
        onSubmit={submit}
        validationMap={validationMap}
        wrapperClassName={clsx([formWrapperClassName, styles.formWrapp])}
        formProps={{
          loadingOnDisabled: false,
          isLoading: false
        }}
      >
        <EmailForm
          isDisplayVerificationButton={isDisplayVerificationEmailButton}
          hasFormComponent={true}
          classNames={classNames}
          buttonProps={buttonProps}
          hintProps={hintProps}
          email={email}
          isEmailSaved={Boolean(email)}
          validationTypes={emailFormProps.validationTypes}
        />

        <PhoneInputGroup
          hasFormComponent={true}
          validationTypes={regPhoneValidationTypes}
          phoneInputGroupProps={basePhoneInputGroupProps}
          buttonProps={buttonProps}
          hintProps={hintProps}
          phoneHintClassName={styles.helpText}
          shouldShowVerifyButton={shouldShowVerifyButton}
          verifiedPhoneEditButton={verifiedPhoneEditButton}
          regPhoneProps={{
            ...regPhoneProps,
            ...customRegPhoneProps
          }}
          verifyButtonProps={{
            showVerifyButtonTillVerifiedStatus,
            errors,
            isVerifying,
            phoneButton,
            editButtonProps,
            isLocked: isLocked || isCodeSend,
            isAllowedPhoneCode,
            phoneFormField,
            isPhoneSaving,
            isPhoneVerified,
            hasTurnOffPhoneVerification,
            userPhone: userPhoneNumber,
            inputPhone: watchPhone,
            email: watchEmail,
            phoneError: errors.phone,
            onCancel: cancel,
            onVerify: handleVerify,
            onSave: handleSave
          }}
        />

        {SHOW_PHONE_VERIFICATION && isVerifying && (
          <>
            <InputField
              {...baseVerificationCodeInputProps}
              isClearErrorsOnFocus={true}
            />

            {Boolean(lockedTime) && (
              <FormHelpText
                className={clsx(styles.helpText, helpTextClassName)}
              >
                <LockedText
                  textWithDurationProps={textWithDurationProps}
                  time={lockedTime}
                  text={t(
                    `accountingMessages.phoneVerification.${
                      locked.reason?.reason || locked.reason
                    }`
                  )}
                />
              </FormHelpText>
            )}

            {Boolean(verifyTime) && !lockedTime && (
              <FormHelpText
                className={clsx(styles.helpText, helpTextClassName)}
              >
                <TextWithDuration
                  text={t('phoneVerification.code.hint.time')}
                  time={verifyTime}
                  textWithDurationProps={textWithDurationProps}
                />
              </FormHelpText>
            )}

            {!phoneVerification.isConfirmCodeLocked && VerifSubmitButton}
          </>
        )}
      </FormBuilder>
    );
  }

  const lockedText = {
    type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
    className: clsx(styles.helpText, helpTextClassName),
    children: (
      <LockedText
        textWithDurationProps={textWithDurationProps}
        time={lockedTime}
        text={t(
          `accountingMessages.phoneVerification.${
            locked.reason?.reason || locked.reason
          }`
        )}
      />
    )
  };

  if (PartnerPhoneAndEmailVerification) {
    return (
      <PartnerPhoneAndEmailVerification
        hasTurnOffPhoneVerification={hasTurnOffPhoneVerification}
        hidePhoneSubmitButton={hidePhoneSubmitButton}
        minNumberLength={minNumberLength}
        phoneValidator={phoneValidator}
        mainInputFieldSettings={mainInputFieldSettings}
        regPhoneProps={regPhoneProps}
        handleResend={handleResend}
        dynamicValues={dynamicValues}
        submit={submit}
        lockedText={lockedText}
        methods={methods}
        phoneButton={phoneButton}
        isPhoneVerified={isPhoneVerified}
        emailFormComponent={emailFormComponent}
        phoneVerification={phoneVerification}
        verifyButton={verifyButtonComponent}
      />
    );
  }

  const phoneInputGroup = {
    ...basePhoneInputGroupProps,
    type: FORM_COMPONENTS_TYPES.FORM_ROW,
    fields: [
      {
        ...regPhoneProps,
        ...customRegPhoneProps,
        type: FORM_COMPONENTS_TYPES.REG_PHONE,
        validationTypes: regPhoneValidationTypes
      },
      shouldShowVerifyButton && verifyButtonComponent,
      shouldShowVerifyPhoneEditButton
    ]
  };

  const {
    iconNameStateVerified = 'icons/general/state/success',
    iconNameStateNotVerified = 'icons/general/state/warning',
    iconColorStateNotVerified = 'state_warning',
    iconColorStateVerified = 'state_success',
    iconClassName = '',
    textColor = 'po_txt_color_3',
    hintClassName = ''
  } = hintProps;

  const phoneHelpText = {
    type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
    children: t(
      `phoneVerification.phone.message.${isPhoneVerified ? '' : 'not'}verified`
    ),
    icon: isPhoneVerified ? iconNameStateVerified : iconNameStateNotVerified,
    iconColor: isPhoneVerified
      ? iconColorStateVerified
      : iconColorStateNotVerified,
    className: clsx(styles.helpText, hintClassName),
    iconClassName,
    textColor
  };

  const button = isVerificationTimeout
    ? {
        type: FORM_COMPONENTS_TYPES.BUTTON,
        value: 'phoneVerification.code.button.resend',
        disabled: isLocked,
        onClick: handleResend,
        classNames: { className: styles.button },
        'data-role': 'phone-verification-btn-resend',
        ...phoneVerificationButtonProps
      }
    : {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: 'phoneVerification.code.button.submit',
        disabled:
          watchCode?.replaceAll(DEFAULT_MASK_CHAR, '').length < 3 || isLocked,
        classNames: { className: styles.button },
        'data-role': 'phone-verification-btn-submit',
        ...phoneVerificationButtonProps
      };

  const codeInputField = {
    ...baseVerificationCodeInputProps,
    type: FORM_COMPONENTS_TYPES.INPUT_FIELD
  };

  const codeHelpText = {
    type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
    className: clsx(styles.helpText, helpTextClassName),
    children: (
      <TextWithDuration
        text={t('phoneVerification.code.hint.time')}
        time={verifyTime}
        textWithDurationProps={textWithDurationProps}
      />
    )
  };

  const codeForm = [
    ...((SHOW_PHONE_VERIFICATION && [
      codeInputField,
      Boolean(lockedTime) && lockedText,
      Boolean(verifyTime) && !lockedTime && codeHelpText,
      !phoneVerification.isConfirmCodeLocked && button
    ]) ||
      [])
  ];

  const unVerifyingComponentList = [
    ...((SHOW_EMAIL_VERIFICATION && [emailFormComponent]) || []),
    ...((SHOW_PHONE_VERIFICATION && [phoneInputGroup]) || [])
  ];

  if (
    hasTurnOffPhoneVerification &&
    SHOW_PHONE_VERIFICATION &&
    !hidePhoneSubmitButton
  ) {
    unVerifyingComponentList.push(lockedTime ? lockedText : phoneHelpText);
  }

  const componentsList = isVerifying
    ? [
        ...((SHOW_EMAIL_VERIFICATION && [emailFormComponent]) || []),
        ...((SHOW_PHONE_VERIFICATION && [phoneInputGroup]) || []),
        ...codeForm
      ]
    : unVerifyingComponentList;

  return (
    <FormBuilder
      components={componentsList}
      formMethods={methods}
      onSubmit={submit}
      wrapperClassName={clsx([formWrapperClassName, styles.formWrapp])}
      formProps={{
        loadingOnDisabled: false,
        isLoading: false
      }}
    />
  );
};

export default PhoneAndEmailVerification;
