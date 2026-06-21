import { FORM_COMPONENTS_TYPES, FORM_VALIDATION_TYPES } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';

const MAX_VALUE = 60;

type UseFormComponentsProps = {
  isEdit: boolean;
  minValue: number;
  onCancel: () => void;
  onEdit: () => void;
  styles: Record<string, string>;
  isDisabledSubmit: boolean;
};

const useFormComponents = ({
  isEdit,
  minValue,
  onCancel,
  onEdit,
  styles,
  isDisabledSubmit
}: UseFormComponentsProps) => {
  const { t } = useI18n();

  const editButton = {
    type: FORM_COMPONENTS_TYPES.BUTTON,
    key: 'responsibleGambling-edit',
    classNames: {
      className: styles.button
    },
    onClick: onEdit,
    value: 'responsibleGambling.realityCheck.edit',
    size: 'l',
    intent: 'primary',
    actionType: 'color1'
  };

  const saveButton = {
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    key: 'responsibleGambling-save',
    value: 'responsibleGambling.realityCheck.save',
    size: 'l',
    intent: 'primary',
    actionType: 'color1',
    disabled: isDisabledSubmit,
    classNames: {
      className: styles.saveButton
    }
  };

  const cancelButton = {
    type: FORM_COMPONENTS_TYPES.BUTTON,
    value: 'responsibleGambling.realityCheck.cancel',
    key: 'responsibleGambling-cancel',
    size: 'l',
    intent: 'primary',
    actionType: 'color2',
    onClick: onCancel,
    classNames: {
      className: styles.button
    }
  };

  const buttons = !isEdit ? [cancelButton, editButton] : [saveButton];

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      currency: t('responsibleGambling.realityCheck.minutes'),
      name: 'maxSessionTime',
      key: !isEdit ? 'available-session-time' : 'unavailable-session-time',
      inputType: 'number',
      size: 'm',
      classNames: {
        currencyClassName: styles.currencyClassName,
        inputClassName: styles.inputClassName
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minValue || 1,
            'responsibleGambling.realityCheck.minSessionValidator',
            [t('responsibleGambling.realityCheck.minutes')]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            MAX_VALUE,
            'responsibleGambling.realityCheck.minSessionValidator',
            [t('responsibleGambling.realityCheck.minutes')]
          ]
        }
      ],
      label: 'responsibleGambling.realityCheck.maxSessionTime',
      maxLength: MAX_VALUE,
      disabled: !isEdit
    },

    ...buttons
  ];

  return componentsList;
};

export default useFormComponents;
