import { FORM_COMPONENTS_TYPES, FORM_VALIDATION_TYPES } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';

const MAX_VALUE = 60;

interface IProps {
  isEdit: boolean;
  minValue: number;
  onCancel: () => void;
  onEdit: () => void;
  isActive: boolean;
  buttonsProps?: {
    edit?: Record<string, unknown>;
    save?: Record<string, unknown>;
    cancel?: Record<string, unknown>;
  };
  amountInputProps?: Record<string, unknown>;
}

const useFormComponents = ({
  isEdit,
  minValue,
  onCancel,
  onEdit,
  isActive,
  buttonsProps = {},
  amountInputProps = {}
}: IProps) => {
  const { t } = useI18n();

  const editButton = {
    type: FORM_COMPONENTS_TYPES.BUTTON,
    onClick: onEdit,
    value: 'responsibleGambling.realityCheck.edit',
    size: 'l',
    intent: 'primary',
    actionType: 'color1',
    disabled: !isActive,
    ...buttonsProps?.edit
  };

  const saveButton = {
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    value: 'responsibleGambling.realityCheck.save',
    size: 'l',
    ...buttonsProps?.save
  };

  const cancelButton = {
    type: FORM_COMPONENTS_TYPES.BUTTON,
    value: 'responsibleGambling.realityCheck.cancel',
    size: 'l',
    intent: 'quaternary',
    actionType: 'color4',
    onClick: onCancel,
    ...buttonsProps?.cancel
  };

  const buttons = isEdit ? [saveButton, cancelButton] : [editButton];

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      currency: t('responsibleGambling.realityCheck.minutes'),
      name: 'maxSessionTime',
      key: !isEdit ? 'available-session-time' : 'unavailable-session-time',
      inputType: 'tel',
      inputMode: 'numeric',
      maxLength: 2,
      onlyIntegers: true,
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
      disabled: !isEdit,
      ...amountInputProps
    },

    ...buttons
  ];

  return componentsList;
};

export default useFormComponents;
