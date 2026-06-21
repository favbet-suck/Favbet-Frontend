import { useCallback, useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { FORM_COMPONENTS_TYPES, FORM_VALIDATION_TYPES } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { LIMITS_PERIODS } from '../../../../../../constants';
import { getPeriodElements } from '../../../../../../utils/getPeriodElements';

interface IProps {
  isInputDisabled: boolean;
  isDisabled: boolean;
  currency: string;
  isEdit: boolean;
  isEditable: boolean;
  amountInputProps?: Record<string, unknown>;
  onEdit: () => void;
}

const useLimitFormFields = ({
  isInputDisabled,
  isDisabled,
  currency,
  isEdit,
  isEditable,
  amountInputProps,
  onEdit
}: IProps) => {
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();
  const { hasCurrencyConvertation = false } = useOtherSettings();

  const translate = useCallback(
    (key: string) => t(`responsibleGambling.limits.form.${key}`),
    [t]
  );

  const elements = useMemo(
    () => getPeriodElements(LIMITS_PERIODS, isInputDisabled, translate),
    [isInputDisabled, translate]
  );

  const baseComponents = [
    {
      type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
      name: 'period',
      key: isInputDisabled
        ? 'unavailable-input-radio-group'
        : 'available-input-radio-group',
      size: 'm',
      label: 'responsibleGambling.limits.form.period',
      direction: isMobile ? 'column' : 'row',
      elements,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'responsibleGambling.limits.form.limitSum',
      inputType: 'tel',
      inputMode: 'numeric',
      onlyIntegers: true,
      maxLength: 15,
      disabled: isInputDisabled,
      displayCurrencyConvertation: hasCurrencyConvertation,
      currency,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      isOnChangeValidation: !isInputDisabled,
      formatRules: {
        allowNull: false
      },
      ...amountInputProps
    }
  ];

  const buttons = !isEdit
    ? [
        {
          type: FORM_COMPONENTS_TYPES.BUTTON,
          actionType: 'color1',
          intent: 'primary',
          onClick: onEdit,
          value: 'responsibleGambling.limits.form.edit',
          disabled: isDisabled
        }
      ]
    : [
        {
          type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
          value: 'responsibleGambling.limits.form.save',
          disabled: isDisabled
        }
      ];

  return isEditable ? [...baseComponents, ...buttons] : baseComponents;
};

export default useLimitFormFields;
