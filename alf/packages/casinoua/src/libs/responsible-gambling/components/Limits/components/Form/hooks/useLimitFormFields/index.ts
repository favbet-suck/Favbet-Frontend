import { useCallback, useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { FORM_COMPONENTS_TYPES, FORM_VALIDATION_TYPES } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { getPeriodElements } from '@namespace/responsible-gambling';
import { LIMITS_PERIODS } from '../../../../../../constants';

import styles from '../../index.module.css';

type UseLimitFormFieldsProps = {
  currency: string;
  isDisabledSubmit: boolean;
};

const useLimitFormFields = ({
  currency,
  isDisabledSubmit
}: UseLimitFormFieldsProps) => {
  const { t } = useI18n();
  const { hasCurrencyConvertation = false } = useOtherSettings();

  const translate = useCallback(
    (key: string) => t(`responsibleGambling.limits.form.${key}`),
    [t]
  );

  const elements = useMemo(
    () => getPeriodElements(LIMITS_PERIODS, false, translate),
    [translate]
  );

  const baseComponents = [
    {
      type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
      name: 'period',
      key: 'available-input-radio-group',
      size: 'm',
      direction: 'column',
      elements,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: 'available-input-limit',
      label: 'responsibleGambling.limits.form.limitSum',
      placeholder: 'responsibleGambling.limits.form.limitSum.placeholder',
      disabled: false,
      size: 'm',
      displayCurrencyConvertation: hasCurrencyConvertation,
      currency,
      classNames: {
        currencyClassName: styles.currencyClassName,
        inputClassName: styles.inputClassName
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [
            10,
            'responsiblegambling.limits.validators.maxCharacterLengthValidator'
          ]
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'responsibleGambling.limits.form.save',
      disabled: isDisabledSubmit
    }
  ];

  return baseComponents;
};

export default useLimitFormFields;
