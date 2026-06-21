import { FC, useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { ATextProps, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  CheckboxField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  RadioGroup,
  SelectField,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import FormHeader from '../../../../common/FormHeader';
import { getPeriodElements } from '../../../../utils/getPeriodElements';
import { SelfExclusionFormData, SelfExclusionLimits } from '../../types';

import styles from './index.module.css';

const OPTION_VALUES = ['I_WANT_A_BREAK', 'I_AM_ADDICTIED', 'I_AM_WONDERING'];

interface IProps {
  onSubmit: (value: SelfExclusionLimits) => void;
  data: Partial<SelfExclusionFormData>;
  isFormDisabled: boolean;
  isEditable: boolean;
  periods: string[];
  labelClassName?: string;
  headerProps?: Pick<ATextProps, 'className' | 'size' | 'breed' | 'color'>;
  repeatForm?: boolean;
  classNames?: { formRepeatStyle: string };
}

export const Form: FC<IProps> = ({
  onSubmit,
  data = {},
  headerProps,
  isFormDisabled,
  isEditable,
  periods = [],
  labelClassName,
  repeatForm = false,
  classNames = {}
}) => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const { formRepeatStyle = '' } = classNames;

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

  const fieldsDirection = isMobile ? 'column' : 'row';
  const reasonOptions = OPTION_VALUES.map((i) => ({
    value: i,
    name: t(`responsibleGambling.exclusionLimit.reason.${i}`)
  }));

  return (
    <Box
      direction="column"
      className={`${formRepeatStyle || styles.formWrap} ${
        isFormDisabled ? styles.disabledForm : ''
      }`}
    >
      <FormHeader
        {...headerProps}
        text={
          !repeatForm ? t(`responsibleGambling.exclusionLimit.sectionName`) : ''
        }
      />
      <FormBuilder
        formProps={{
          dynamicValues: {
            period: data.period,
            ...(shouldHaveReason && { reason: data.reason })
          }
        }}
        formMethods={formMethods}
        onSubmit={onSubmit}
        formConfig={{ defaultValues: data }}
        wrapperClassName={styles.form}
      >
        <RadioGroup
          name="period"
          size="m"
          label={`responsibleGambling.exclusionLimit${repeatForm ? '.extensions' : ''}.period`}
          direction={fieldsDirection}
          elements={elements}
          wrap={true}
          classNames={{
            labelClassName: clsx(styles.labelClassName, labelClassName)
          }}
        />
        {excludeFromMaillists && !repeatForm && (
          <CheckboxField
            name="advertising"
            size="m"
            label="responsibleGambling.exclusionLimit.excludeFromMaillists"
            disabled={isFormDisabled}
          />
        )}
        {shouldHaveReason && (
          <SelectField
            name="reason"
            label="responsibleGambling.exclusionLimit.reason.label"
            placeholder="responsibleGambling.exclusionLimit.reason.placeholder"
            validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
            disabled={isFormDisabled || !isEditable}
            options={reasonOptions}
          />
        )}
        {isEditable && (
          <SubmitButton
            value={`responsibleGambling.exclusionLimit.${!repeatForm ? 'save' : 'update'}`}
            disabled={isFormDisabled || (shouldHaveReason && !reason)}
          />
        )}
      </FormBuilder>
    </Box>
  );
};
