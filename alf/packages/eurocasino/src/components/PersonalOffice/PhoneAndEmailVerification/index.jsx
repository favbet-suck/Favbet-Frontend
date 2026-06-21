import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { isEqual } from 'lodash-es';
import {
  ERROR_TYPES,
  LockedText,
  makeHandleVerify,
  phoneFormField,
  TextWithDuration,
  useEmailFormComponent,
  usePhoneVerification,
  withPlusPrefix
} from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { getCountryByPhoneNumber, useReferenceStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods,
  useStrictPhoneCodeChange
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useUpdatePhoneNumber2 } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { useVerifyButtonComponent } from './useVerifyButtonComponent';

import styles from './index.module.css';

const DEFAULT_MASK_CHAR = '_';

const AVAILABLE_VERIFICATION_TYPES = {
  PHONE: 'phone',
  EMAIL: 'email'
};

const defaultPhoneCodeProp = '380';

const PhoneAndEmailVerification = () => {
  const inputRef = useRef(null);
  const { t } = useI18n();
  const { push } = useHistory();
  const phoneCodes = useReferenceStore('phoneCodes');
  const { successNotification, errorNotification } = useNotifications();
  const strictPhoneCodeChange = useStrictPhoneCodeChange({
    inputRef
  });
  const {
    availableProfileDataVerificationsTypes = [
      AVAILABLE_VERIFICATION_TYPES.PHONE,
      AVAILABLE_VERIFICATION_TYPES.EMAIL
    ]
  } = useOtherSettings();
  const { changePhoneNumber } = useGeneralRoutes();
  const phoneVerification = usePhoneVerification();
  const [isCodeSend, setIsCodeSend] = useState(false);

  const {
    updatePhone,
    isFetching: isPhoneSaving,
    isPhoneDuplicateError
  } = useUpdatePhoneNumber2();

  const uaPhoneCode = phoneCodes.find((i) => i.iso1Code === 'UA');

  const regPhoneProps = {
    formProps: {
      defaultCountryCode: 'UA'
    },
    phoneCodes: uaPhoneCode ? [uaPhoneCode] : undefined,
    preventCodeChange: true
  };

  const {
    accountStatuses,
    email,
    countryId,
    phoneNumber: userPhoneNumber
  } = useUserStore(['phoneNumber', 'accountStatuses', 'email', 'countryId']);

  const phoneNumber = userPhoneNumber || withPlusPrefix(defaultPhoneCodeProp);
  const { isPhoneVerified } = accountStatuses;
  const SHOW_PHONE_VERIFICATION =
    availableProfileDataVerificationsTypes.includes(
      AVAILABLE_VERIFICATION_TYPES.PHONE
    );
  const SHOW_EMAIL_VERIFICATION =
    availableProfileDataVerificationsTypes.includes(
      AVAILABLE_VERIFICATION_TYPES.EMAIL
    );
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
    setValue
  } = methods;
  const watchPhone = watch('phone');
  const watchCode = watch('code');
  const watchEmail = watch('email', email);

  const { element: emailFormComponentProps } = useEmailFormComponent({
    buttonProps: {
      size: 'xl',
      intent: 'secondary'
    },
    hintProps: {
      textColor: 'txt_color_7',
      iconClassName: styles.verificationIconContainer
    },
    isEmailSaved: Boolean(email),
    email: watchEmail
  });

  const {
    verify,
    confirm,
    cancel,
    verificationData,
    isVerificationTimeout,
    isVerifying,
    isLocked,
    verifyTime,
    lockedTime
  } = phoneVerification;

  const { error = {}, locked = {} } = verificationData;
  const { reason, type: errorType } = error;

  const emailFormComponent = {
    ...emailFormComponentProps,
    inputSize: 's',
    classNames: {
      wrapperClassName: styles.inputWrap,
      buttonClassName: styles.emailButton
    }
  };

  const phoneButton = {
    type: FORM_COMPONENTS_TYPES.BUTTON,
    classNames: { className: styles.phoneButton },
    size: 'xl',
    intent: 'secondary',
    actionType: 'color1'
  };

  const lockedText = {
    type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
    className: clsx(styles.helpText),
    children: (
      <LockedText
        time={lockedTime}
        text={t(
          `accountingMessages.phoneVerification.${
            locked.reason?.reason || locked.reason
          }`
        )}
      />
    )
  };

  const defaultPhoneCode = phoneCodes.find(
    ({ iso1Code }) => iso1Code === countryId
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

  const submit = useCallback(
    (data) => {
      return SHOW_PHONE_VERIFICATION ? confirm({ code: data.code }) : null;
    },
    [confirm, SHOW_PHONE_VERIFICATION]
  );

  const handleVerify = useCallback(async () => {
    if (isCodeSend) {
      return;
    }

    setIsCodeSend(true);

    await asyncAttempt(makeHandleVerify, {
      watchPhone,
      userPhoneNumber,
      enablePreSaveOnPureVerification: true,
      updatePhone,
      isPhoneDuplicateError,
      clearErrors,
      verify,
      onError: () =>
        errorNotification(t('web.phoneVerification.phone.error.duplicate'))
    });

    setIsCodeSend(false);
  }, [
    isCodeSend,
    watchPhone,
    userPhoneNumber,
    updatePhone,
    isPhoneDuplicateError,
    clearErrors,
    verify,
    errorNotification,
    t
  ]);

  const handleResend = useCallback(() => {
    const { phone } = getValues();

    clearErrors();
    reset({ phone, code: '' });

    return verify({ phoneNumber: '' });
  }, [verify, getValues, clearErrors, reset]);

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

  const isAllowedPhoneCode = Boolean(
    getCountryByPhoneNumber(
      regPhoneProps.phoneCodes ?? phoneCodes,
      watchPhone?.code
    )
  );

  const handleCancel = useCallback(() => {
    // To show timer if user want to cancel verification
    verify({ phoneNumber: watchPhone?.number }, { shouldSkipPhonecheck: true });
    cancel();
  }, [verify, watchPhone, cancel]);

  const verifyButtonComponent = useVerifyButtonComponent({
    showVerifyButtonTillVerifiedStatus: true,
    errors,
    isVerifying,
    phoneButton,
    isLocked: isLocked || isCodeSend,
    isAllowedPhoneCode,
    phoneFormField,
    isPhoneSaving,
    isPhoneVerified,
    hasTurnOffPhoneVerification: true,
    userPhone: userPhoneNumber,
    inputPhone: watchPhone,
    phoneError: errors.phone,
    onCancel: handleCancel,
    onVerify: handleVerify,
    onSave: handleSave
  });

  const verifyButton = { ...verifyButtonComponent, ...phoneButton };

  const phoneInputGroup = {
    type: FORM_COMPONENTS_TYPES.FORM_ROW,
    name: 'phoneVerification',
    label: 'phoneVerification.phone.label',
    fields: [
      {
        ...regPhoneProps,
        type: FORM_COMPONENTS_TYPES.REG_PHONE,
        name: 'phone',
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          FORM_VALIDATION_TYPES.PHONE_ONLY_NUMBER
        ],
        disabled: isPhoneVerified || isLocked,
        formProps: {
          dynamicValues,
          ...regPhoneProps.formProps
        },
        intent: 'default',
        'data-role': 'phone-verification',
        inputRef,
        onKeyDown: strictPhoneCodeChange.onKeyDown,
        onClick: (e) => {
          strictPhoneCodeChange.onClick(e);
          if (!isAllowedPhoneCode) {
            const defaultPhone = phoneFormField(
              phoneCodes,
              withPlusPrefix(defaultPhoneCodeProp)
            );
            setValue('phone', defaultPhone);
          }
        },
        beforeMaskedValueChange:
          strictPhoneCodeChange.onBeforeMaskedValueChange,
        classNames: {
          containerClassName: styles.phoneInput,
          iconContainerClassName: styles.iconContainer
        },
        ...(isPhoneVerified && {
          icon: (
            <Icon
              onClick={() => push(changePhoneNumber)}
              className={styles.changePhoneIcon}
              name="icons/general/action/edit"
              color="input_txt"
              size="s"
            />
          )
        }),
        inputSize: 's'
      },
      !isPhoneVerified && verifyButton
    ],
    classNames: {
      labelClassName: styles.label,
      containerClassName: styles.inputButtonBlock,
      wrapperClassName: styles.codeInputWrap
    },
    'data-role': 'phone-verification'
  };

  const phoneHelpText = {
    type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
    children: t(
      `phoneVerification.phone.message.${isPhoneVerified ? '' : 'not'}verified`
    ),
    icon: `icons/general/state/${isPhoneVerified ? 'success' : 'warning'}`,
    iconColor: `state_${isPhoneVerified ? 'success' : 'warning'}`,
    textColor: 'txt_color_7',
    className: styles.helpText
  };

  const codeHelpText = {
    type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
    className: styles.helpText,
    children: (
      <TextWithDuration
        text={t('web.profile.time.code.notification')}
        time={verifyTime}
        textWithDurationProps={{
          infoColor: 'po_txt_color_1',
          infoCounterColor: 'po_accent_color_1',
          counterClassName: styles.duration
        }}
      />
    )
  };

  const codeForm = [
    ...((SHOW_PHONE_VERIFICATION && [
      {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        mask: '99999',
        name: 'code',
        label: 'phoneVerification.code.label',
        disabled: isVerificationTimeout || isLocked,
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.CODE_VALIDATOR,
            parameters: [undefined, DEFAULT_MASK_CHAR]
          }
        ],
        classNames: {
          wrapperClassName: styles.codeInputWrap,
          inputClassName: styles.input
        },
        isOnChangeValidation: false,
        isClearErrorsOnChange: true,
        'data-role': 'phone-verification-code'
      },
      Boolean(lockedTime) && lockedText,
      Boolean(verifyTime) && !lockedTime && codeHelpText,
      {
        ...(isVerificationTimeout
          ? {
              ...phoneButton,
              type: FORM_COMPONENTS_TYPES.BUTTON,
              value: 'phoneVerification.code.button.resend',
              disabled: isLocked,
              onClick: handleResend,
              classNames: { className: styles.codeButton },
              'data-role': 'phone-verification-btn-resend'
            }
          : {
              ...phoneButton,
              type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
              value: 'phoneVerification.code.button.submit',
              disabled:
                watchCode.replaceAll(DEFAULT_MASK_CHAR, '').length < 3 ||
                isLocked,
              classNames: { className: styles.codeButton },
              'data-role': 'phone-verification-btn-submit'
            })
      }
    ]) ||
      [])
  ];

  const phoneVerificationMessage = SHOW_PHONE_VERIFICATION
    ? [lockedTime ? lockedText : phoneHelpText]
    : [];

  const unVerifyingComponentList = [
    ...(SHOW_EMAIL_VERIFICATION ? [emailFormComponent] : []),
    ...(SHOW_PHONE_VERIFICATION ? [phoneInputGroup] : []),
    ...phoneVerificationMessage
  ];

  const verifyingComponentsList = [
    ...((SHOW_EMAIL_VERIFICATION && [emailFormComponent]) || []),
    ...((SHOW_PHONE_VERIFICATION && [phoneInputGroup]) || []),
    ...codeForm
  ];

  const componentsList = isVerifying
    ? verifyingComponentsList
    : unVerifyingComponentList;

  return (
    <FormBuilder
      components={componentsList}
      formMethods={methods}
      onSubmit={submit}
      wrapperClassName={styles.formWrapp}
      formProps={{
        loadingOnDisabled: false,
        isLoading: false
      }}
    />
  );
};

export default PhoneAndEmailVerification;
