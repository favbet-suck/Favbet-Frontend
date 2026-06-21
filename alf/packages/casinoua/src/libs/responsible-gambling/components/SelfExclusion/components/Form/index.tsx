import { FC, useCallback, useMemo } from 'react';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { getPeriodElements } from '@namespace/responsible-gambling';
import {
  FormField,
  SelfExclusionFormData,
  SelfExclusionLimits
} from '../../types';

import styles from './index.module.css';

const OPTION_VALUES = ['I_WANT_A_BREAK', 'I_AM_ADDICTIED', 'I_AM_WONDERING'];

type FormProps = {
  onSubmit: (value: SelfExclusionLimits) => void;
  data: Partial<SelfExclusionFormData>;
  isFormDisabled: boolean;
  isEditable: boolean;
  periods: string[];
};

export const Form: FC<FormProps> = ({
  onSubmit,
  data = {},
  isFormDisabled,
  isEditable,
  periods = []
}) => {
  const { t } = useI18n();

  const { userSettings = {} } = useOtherSettings();
  const shouldHaveReason = !userSettings.hideSelfExclusionReason;

  const { excludeFromMaillists } = data;

  const formMethods = useFormMethods({
    defaultValues: {
      ...(shouldHaveReason && { reason: data.reason }),
      ...(excludeFromMaillists && { advertising: data.advertising })
    }
  });

  const { watch } = formMethods;
  const reason = watch('reason', '');

  const translate = useCallback(
    (key: string) => t(`responsibleGambling.exclusionLimit.${key}`),
    [t]
  );

  const elements = useMemo(
    () => getPeriodElements(periods, isFormDisabled, translate),
    [isFormDisabled, translate, periods]
  );

  const fields: FormField[] = [
    {
      type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
      name: 'period',
      size: 'm',
      direction: 'column',
      elements,
      wrap: true,
      classNames: {
        labelClassName: styles.labelClassName
      }
    }
  ];

  if (excludeFromMaillists) {
    fields.push({
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      size: 'm',
      name: 'advertising',
      label: `responsibleGambling.exclusionLimit.excludeFromMaillists`,
      disabled: isFormDisabled
    });
  }

  if (shouldHaveReason) {
    fields.push({
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'reason',
      label: 'responsibleGambling.exclusionLimit.reason.label',
      placeholder: 'responsibleGambling.exclusionLimit.reason.placeholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      disabled: isFormDisabled || !isEditable,
      options: OPTION_VALUES.map((i) => ({
        value: i,
        name: t(`responsibleGambling.exclusionLimit.reason.${i}`)
      }))
    });
  }

  const button = isEditable
    ? {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: `responsibleGambling.exclusionLimit.save`,
        disabled: isFormDisabled || (shouldHaveReason && !reason)
      }
    : {};

  const components = [...fields, button];

  return (
    <Box
      direction="column"
      className={`${styles.formWrap} ${
        isFormDisabled ? styles.disabledForm : ''
      }`}
    >
      <FormBuilder
        formProps={{
          dynamicValues: {
            period: data.period,
            ...(shouldHaveReason && { reason: data.reason })
          }
        }}
        formMethods={formMethods}
        components={components}
        onSubmit={onSubmit}
        formConfig={{ defaultValues: data }}
        wrapperClassName={styles.form}
      />
    </Box>
  );
};
