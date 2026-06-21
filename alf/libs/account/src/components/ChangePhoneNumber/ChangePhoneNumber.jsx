import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { checkPhone } from '@alf/validators';
import {
  PageContext,
  useConfig,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { useReferenceState, useReferenceStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods,
  useStrictPhoneCodeChange
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUpdatePhoneNumber2 } from '@namespace/user';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { checkPassword } from '../../api/checkPassword';
import { PersonalOfficeWrapper } from '../../common';
import TextWithDuration from '../../common/HelpText';
import { ERROR_TYPES } from '../../constants';
import usePhoneVerification from '../../hooks/usePhoneVerification';
import { phoneFormField, withPlusPrefix } from '../../utils/phoneFormField';
import { useAsyncSetPhone } from './hooks/useAsyncSetPhone';
import createPhoneState from './utils/createPhoneState';
import getPhoneFieldValidationTypes from './utils/getPhoneFieldValidationTypes';

import styles from './index.module.css';

const { FETCH_USER_DATA } = userActions;

const DEFAULT_MASK_CHAR = '_';

const ChangePhoneNumber = ({
  id,
  classNames = {},
  componentsMap = {},
  phoneButtonProps = {},
  helpTextProps = {}
}) => {
  const { changePhoneNumberSettings = {}, isPasswordSkipped } =
    useOtherSettings();

  const [isPasswordConfirmed, setIsPasswordConfirmed] = useState(
    Boolean(isPasswordSkipped)
  );

  const phoneInputRef = useRef(null);

  const { t } = useI18n();
  const { page } = useContext(PageContext);
  const { pageConfig = {} } = page;
  const { countryCode } = pageConfig;

  const phoneCodes = useReferenceStore('phoneCodes');

  const {
    textWithDurationProps = {},
    isDisabledSubmitButtonBeforeThreeChar = false,
    isAllowEmptyNumber = false,
    isPasswordConfirmRequired = true
  } = changePhoneNumberSettings;

  const preventPhoneCodeChange =
    pageConfig.preventPhoneCodeChange ||
    changePhoneNumberSettings.preventPhoneCodeChange ||
    false;

  const actualIsPasswordConfirmRequired =
    isPasswordConfirmed || !isPasswordConfirmRequired;

  useReferenceState();

  const { config = {} } = useConfig(id);
  const { minNumberLength, buttonSize = 'l' } = config;
  const {
    phoneNumber,
    id: userId,
    countryId = 'UA'
  } = useUserStore(['phoneNumber', 'id', 'countryId']);
  const { profilePage } = useGeneralRoutes();
  const formMethods = useFormMethods({
    code: '',
    phone: createPhoneState({ isoCode: countryId })
  });

  const strictPhoneCodeChange = useStrictPhoneCodeChange({
    inputRef: phoneInputRef,
    threshold: 7
  });

  const {
    watch,
    getValues,
    setValue,
    formState: { errors },
    clearErrors,
    reset,
    setError
  } = formMethods;
  const password = watch('password') || '';
  const watchPhone = watch('phone');
  const watchCode = watch('code');
  const { isFetching: isPhoneSaving } = useUpdatePhoneNumber2();
  const isPhoneSaved = useMemo(
    () => phoneNumber.replace('+', '') === watchPhone?.number,
    [phoneNumber, watchPhone]
  );
  const isDisabledSubmitButton = useMemo(
    () =>
      isDisabledSubmitButtonBeforeThreeChar &&
      (isEmpty(watchCode) ||
        watchCode?.replaceAll(DEFAULT_MASK_CHAR, '').length < 3),
    [watchCode, isDisabledSubmitButtonBeforeThreeChar]
  );
  const { push } = useHistory();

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
  } = usePhoneVerification();
  const { locked = {}, error = {} } = verificationData;
  const { reason } = error;

  const {
    wrapperClassName = '',
    contentClassName = '',
    phoneButtonClassName = ''
  } = classNames;

  const handleSave = useCallback(async () => {
    const data = getValues();
    clearErrors();

    const phone = withPlusPrefix(data.phone.number);
    const response = await checkPhone(phone);

    if (response.error) {
      setError('phone', 'manual', t(`checkphone.error.${response.errorCode}`));
    } else {
      verify({ phoneNumber: phone });
    }
  }, [getValues, clearErrors, setError, t, verify]);

  const handleResend = useCallback(() => {
    const data = getValues();
    const validNumber = withPlusPrefix(data.phone.number);

    clearErrors();
    reset({
      phone: phoneFormField(phoneCodes, validNumber),
      code: ''
    });

    return verify({ phoneNumber: validNumber });
  }, [verify, getValues, clearErrors, reset, phoneCodes]);

  const passwordConfirmComponentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
      label: t('personalOffice.profile.changePhoneNumber.infoMessage'),
      classNames: {
        wrapperClassName: styles.infoMessage
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'password',
      label: 'personalOffice.profile.changePhoneNumber.password.label',
      placeholder:
        'personalOffice.profile.changePhoneNumber.password.placeholder',
      classNames: {
        wrapperClassName: styles.inputWrapper
      },
      rulesList: [],
      isOnChangeValidation: true,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.profile.changePhoneNumber.password.submitButton',
      disabled: !password.length
    }
  ];

  const defaultPhoneCode = phoneCodes.find(
    ({ iso1Code }) => iso1Code === countryId
  );

  useAsyncSetPhone({
    setValue,
    isPasswordSkipped,
    phoneCodes,
    currentPhoneCode: defaultPhoneCode?.phoneCode
  });

  const dynamicValues = useMemo(
    () => ({
      phone: {
        ...createPhoneState({ isoCode: countryId }),
        ...(isAllowEmptyNumber ? { number: defaultPhoneCode?.phoneCode } : {})
      }
    }),
    [countryId, defaultPhoneCode, isAllowEmptyNumber]
  );

  const phoneFieldValidationTypes = getPhoneFieldValidationTypes(countryId);

  const phoneField = {
    type: FORM_COMPONENTS_TYPES.REG_PHONE,
    name: 'phone',
    validationTypes: phoneFieldValidationTypes,
    inputSize: 's',
    formProps: { dynamicValues },
    disabled: isVerifying || isLocked,
    minNumberLength,
    defaultCountry: countryCode
  };

  if (preventPhoneCodeChange) {
    Object.assign(phoneField, {
      inputRef: phoneInputRef,
      onClick: strictPhoneCodeChange.onClick,
      onKeyDown: strictPhoneCodeChange.onKeyDown,
      beforeMaskedValueChange:
        countryCode && strictPhoneCodeChange.onBeforeMaskedValueChange
    });
  }

  const phoneButton = {
    type: FORM_COMPONENTS_TYPES.BUTTON,
    classNames: { className: clsx(styles.phoneButton, phoneButtonClassName) },
    size: buttonSize,
    intent: 'secondary',
    actionType: 'color1',
    ...phoneButtonProps
  };

  const verifyButton = isVerifying
    ? {
        ...phoneButton,
        value: 'phoneVerification.phone.button.edit',
        onClick: cancel
      }
    : {
        ...phoneButton,
        value: 'phoneVerification.phone.button.save',
        onClick: handleSave,
        disabled:
          !isEmpty(errors.phone) ||
          (isPhoneSaved && isLocked) ||
          !watchPhone?.number?.length,
        processing: isPhoneSaving
      };

  const phoneInputGroup = {
    type: FORM_COMPONENTS_TYPES.FORM_ROW,
    name: 'phoneVerification',
    label: 'phoneVerification.phone.label',
    fields: [phoneField, verifyButton],
    classNames: { labelClassName: styles.label }
  };

  const codeInputField = {
    type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
    label: 'phoneVerification.code.label',
    mask: '99999',
    name: 'code',
    disabled: isVerificationTimeout || isLocked,
    validationTypes: [
      FORM_VALIDATION_TYPES.REQUIRED,
      {
        type: FORM_VALIDATION_TYPES.CODE_VALIDATOR,
        parameters: [undefined, '_']
      }
    ],
    classNames: {
      wrapperClassName: styles.codeInputWrap,
      inputClassName: styles.input
    },
    isOnChangeValidation: false,
    isClearErrorsOnChange: true
  };

  const codeHelpText = {
    type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
    className: styles.helpText,
    children: (
      <TextWithDuration
        time={verifyTime}
        textWithDurationProps={textWithDurationProps}
        text={t('phoneVerification.code.hint.time')}
        {...helpTextProps}
      />
    )
  };

  const lockedText = {
    type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
    className: styles.helpText,
    children: (
      <TextWithDuration
        text={t(
          `accountingMessages.phoneVerification.${
            locked.reason?.reason || locked.reason
          }`
        )}
        time={lockedTime}
        type="error"
        timeFormat="hh:mm:ss"
      />
    )
  };

  const codeConfirmButton = isVerificationTimeout
    ? {
        type: FORM_COMPONENTS_TYPES.BUTTON,
        value: 'phoneVerification.code.button.resend',
        disabled: isLocked,
        size: buttonSize,
        onClick: handleResend,
        classNames: { className: styles.button }
      }
    : {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: 'phoneVerification.code.button.submit',
        size: buttonSize,
        disabled: isLocked || isDisabledSubmitButton,
        classNames: { className: styles.button }
      };

  const codeForm = [
    codeInputField,
    Boolean(lockedTime) && lockedText,
    Boolean(verifyTime) && !lockedTime && codeHelpText,
    codeConfirmButton
  ];

  const changePhoneNumberComponentsList = isVerifying
    ? [phoneInputGroup, ...codeForm]
    : [phoneInputGroup, lockedTime ? lockedText : {}];

  const onCheckPasswordSubmit = useCallback(
    async (fields) => {
      try {
        const { password: pass } = fields;
        await checkPassword({
          userId,
          password: pass
        });
        setIsPasswordConfirmed(true);
      } catch ({ errorCode }) {
        setError('password', 'manual', t(`accountingMessages.${errorCode}`));
      }
    },
    [setError, t, userId]
  );

  const onPhoneVerifySubmit = useCallback(
    (data) => {
      const phone = withPlusPrefix(data.phone.number);

      confirm({ code: data.code, phone }, () => {
        FETCH_USER_DATA();
        push(profilePage);
      });
    },
    [confirm, profilePage, push]
  );

  const onSubmit = useCallback(
    (data, methods) => {
      actualIsPasswordConfirmRequired
        ? onPhoneVerifySubmit(data)
        : onCheckPasswordSubmit(data, methods);
    },
    [
      onCheckPasswordSubmit,
      onPhoneVerifySubmit,
      actualIsPasswordConfirmRequired
    ]
  );

  const componentsList = actualIsPasswordConfirmRequired
    ? changePhoneNumberComponentsList
    : passwordConfirmComponentsList;

  useEffect(() => {
    if (error?.reason) {
      setError(
        error?.type === ERROR_TYPES.CONFIRM ? 'code' : 'phone',
        'manual',
        `accountingMessages.phoneVerification.${reason?.reason || reason}`
      );
    }
  }, [error, setError]);

  return (
    <PersonalOfficeWrapper
      className={contentClassName}
      wrapperClassName={wrapperClassName}
    >
      <FormBuilder
        components={componentsList}
        formMethods={formMethods}
        onSubmit={onSubmit}
        componentsMap={componentsMap}
        wrapperClassName={styles.form}
        formProps={{
          defaultCountryCode: countryId,
          isShowPhoneMask: true,
          loadingOnDisabled: false,
          isLoading: false
        }}
      />
    </PersonalOfficeWrapper>
  );
};

export default ChangePhoneNumber;
