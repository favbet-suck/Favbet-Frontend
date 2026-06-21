import { useCallback, useMemo, useRef } from 'react';
import { find } from 'lodash-es';
import {
  usePhoneCode,
  useReferenceState,
  useReferenceStore,
  useStepperCtxStore
} from '@namespace/common';
import {
  FORM_VALIDATION_TYPES,
  FormBuilder,
  RegPhoneField,
  SubmitButton,
  useFormMethods,
  useStrictPhoneCodeChange
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { passwordRecoveryByPhone } from '@namespace/user';
import { toPeriod } from '../../../utils/toPeriod';

import styles from './index.module.css';

const numberWithoutCode = (v) => v.number.replace(v.code, '');
const makePhoneValidatorCacheKey = ({ number = '' }) => number;

export const PhoneNumberForm = ({
  defaultCountryCode = 'UA',
  onSuccess,
  onError,
  initialValue
}) => {
  const phoneValidationCache = useRef({});
  const phoneInputRef = useRef(null);

  const { t } = useI18n();
  const defaultPhoneCode = usePhoneCode(defaultCountryCode);
  const registrationCountries = useReferenceStore('registrationCountries');
  const { errorNotification } = useNotifications();
  const countryOptions = useMemo(
    () =>
      registrationCountries.map(({ countryName, iso1Code }) => ({
        name: countryName,
        value: iso1Code
      })),
    [registrationCountries]
  );

  const formData = useStepperCtxStore('formData');
  const {
    country = '',
    phone = { isoCode: defaultCountryCode, number: defaultPhoneCode }
  } = formData;

  useReferenceState();

  const providedCountry = country || defaultCountryCode;
  const defaultFormCountryOption = providedCountry
    ? find(countryOptions, ['value', providedCountry])
    : countryOptions[0];

  const defaultValues = {
    country: defaultFormCountryOption?.value,
    phone
  };
  const dynamicPhoneValues = useMemo(
    () => ({
      phone: {
        isoCode: defaultCountryCode,
        code: defaultPhoneCode,
        number: initialValue || defaultPhoneCode
      }
    }),
    [defaultCountryCode, defaultPhoneCode, initialValue]
  );
  const formMethods = useFormMethods({ defaultValues });
  const { watch } = formMethods;
  const phoneValue = watch('phone');

  const strictPhoneCodeChange = useStrictPhoneCodeChange({
    inputRef: phoneInputRef
  });

  const handleSubmit = useCallback(async () => {
    const [error, response] = await asyncAttempt(
      passwordRecoveryByPhone,
      Number(phoneValue.number)
    );

    if (error) {
      if (error.errorCode === 'pds_1805') {
        onError({
          errorCode: error.errorCode,
          form: {
            expiration: toPeriod(error.data.expire),
            phone: phoneValue
          }
        });
        return;
      }

      errorNotification(t('web.forgotpassword.phone.errorinternalpass'));

      return;
    }

    onSuccess({
      expiration: toPeriod(response.data.expire),
      phone: phoneValue
    });
  }, [errorNotification, onError, onSuccess, phoneValue, t]);

  return (
    <FormBuilder
      wrapperClassName={styles.formBuilder}
      formMethods={formMethods}
      onSubmit={handleSubmit}
    >
      <RegPhoneField
        name="phone"
        label="register.steps.personalInfo.mobile"
        data-role="reg-page-phone-field"
        size="m"
        validationTypes={[
          {
            type: FORM_VALIDATION_TYPES.PHONE_WITH_CODE,
            parameters: [
              (v) => ({
                ...v,
                number: numberWithoutCode(v)
              }),
              {
                cache: phoneValidationCache.current,
                generateCacheKey: makePhoneValidatorCacheKey
              },
              {
                allowedCodes: [defaultPhoneCode]
              }
            ]
          }
        ]}
        formProps={{
          dynamicValues: dynamicPhoneValues,
          defaultCountryCode,
          isShowPhoneMask: true
        }}
        inputRef={phoneInputRef}
        onClick={strictPhoneCodeChange.onClick}
        onKeyDown={strictPhoneCodeChange.onKeyDown}
        beforeMaskedValueChange={
          defaultPhoneCode && strictPhoneCodeChange.onBeforeMaskedValueChange
        }
      />
      <SubmitButton size="xl" value="web.forgotpassword.phone.buttonsend" />
    </FormBuilder>
  );
};
