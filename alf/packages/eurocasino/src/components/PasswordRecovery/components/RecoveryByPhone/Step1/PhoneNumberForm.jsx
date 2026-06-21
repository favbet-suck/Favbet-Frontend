import { useCallback, useMemo, useRef } from 'react';
import { find } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import {
  usePhoneCode,
  useReferenceState,
  useReferenceStore,
  useStepperCtxStore
} from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  DEFAULT_NOTIFICATION_TYPES,
  useNotifications
} from '@namespace/notifications';
import { passwordRecoveryByPhone } from '@namespace/user';
import DefaultToastLoginPage from '../../../../Notification/DefaultToastLoginPage';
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
  const { t } = useI18n();
  const phoneValidationCache = useRef({});
  const defaultPhoneCode = usePhoneCode(defaultCountryCode);
  const registrationCountries = useReferenceStore('registrationCountries');
  const { customNotification } = useNotifications();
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

      customNotification({
        NotificationComponent: DefaultToastLoginPage,
        notificationType: DEFAULT_NOTIFICATION_TYPES.ERROR,
        notificationProps: {
          message: t('web.forgotpassword.phone.errorinternalpass')
        }
      });

      return;
    }

    onSuccess({
      expiration: toPeriod(response.data.expire),
      phone: phoneValue
    });
  }, [customNotification, onError, onSuccess, phoneValue, t]);

  const components = [
    {
      type: FORM_COMPONENTS_TYPES.REG_PHONE,
      name: 'phone',
      'data-role': 'reg-page-phone-field',
      validationTypes: [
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
      ],
      formProps: { dynamicValues: dynamicPhoneValues },
      inputSize: 's',
      size: 's'
    },
    {
      type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
      className: styles.helperText,
      children: (
        <Box
          wrap={true}
          gap="xs"
          align="center"
          className={styles.helperTextContent}
        >
          <AText breed="R" size="s" color="input_help_txt">
            {t('web.forgotpassword.phone.startnfo1')}
          </AText>
          <AText breed="R" size="s" color="input_help_txt">
            {t('web.forgotpassword.phone.startinfo2')}
          </AText>
          <AText breed="R" size="s" color="input_help_txt">
            {t('web.forgotpassword.phone.startinfo3')}
          </AText>
        </Box>
      )
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      size: 'xl',
      value: 'web.forgotpassword.phone.buttonsend'
    }
  ];

  return (
    <FormBuilder
      wrapperClassName={styles.formBuilder}
      components={components}
      formMethods={formMethods}
      onSubmit={handleSubmit}
      formProps={{
        defaultCountryCode: 'UA',
        isShowPhoneMask: true
      }}
    />
  );
};
