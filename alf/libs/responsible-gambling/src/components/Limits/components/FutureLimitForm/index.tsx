import { FC, PropsWithChildren, useCallback, useEffect } from 'react';
import clsx from 'clsx';
import { isString } from 'lodash-es';
import { Box } from '@alf/uikit';
import { FormBuilder, useFormMethods } from '@namespace/forms';
import { responsibleGamblingActions } from '../../../../store/actions';
import { useResponsibleGamblingStore } from '../../../../store/store';
import { getLimitPeriod } from '../../../../utils/getLimitPeriod';
import { ResponsibleGamblingType } from '../../types';
import useLimitFormFields from '../Form/hooks/useLimitFormFields';
import { ISubmitHandlerData } from './types';

import styles from './index.module.css';

interface IProps extends PropsWithChildren {
  type: ResponsibleGamblingType;
  isEditable?: boolean;
  isDisabled: boolean;
  onSubmit: (data: ISubmitHandlerData) => void;
  currency: string;
  period: number | string;
  amount: number | string;
  className: string;
  isLoaded: boolean;
  amountInputProps?: Record<string, unknown>;
}

const { SET_IS_FUTURE_LIMIT_EDIT } = responsibleGamblingActions;

export const FutureLimitForm: FC<IProps> = ({
  type,
  isEditable = true,
  isDisabled = false,
  onSubmit,
  currency,
  children,
  period,
  amount,
  className = '',
  isLoaded,
  amountInputProps
}) => {
  const { isFutureLimitEdit } = useResponsibleGamblingStore(
    type as ResponsibleGamblingType
  );

  const defaultValues = {
    amount,
    period
  };

  const formMethods = useFormMethods({ defaultValues });
  const { reset } = formMethods;
  const isInputDisabled = isDisabled || !isFutureLimitEdit || !isEditable;

  const submitHandler = useCallback(
    (data: ISubmitHandlerData) => {
      onSubmit(data);
      SET_IS_FUTURE_LIMIT_EDIT({ limitType: type, isEdit: false });
    },
    [onSubmit, type]
  );

  const handleEdit = useCallback(() => {
    SET_IS_FUTURE_LIMIT_EDIT({ limitType: type, isEdit: !isFutureLimitEdit });
  }, [isFutureLimitEdit, type]);

  const components = useLimitFormFields({
    isInputDisabled,
    isDisabled,
    currency,
    isEdit: isFutureLimitEdit,
    isEditable,
    amountInputProps,
    onEdit: handleEdit
  });

  useEffect(() => {
    if (isLoaded) {
      reset({
        amount,
        period: isString(defaultValues.period)
          ? defaultValues.period
          : getLimitPeriod(defaultValues.period)
      });
    }
  }, [isLoaded]);

  useEffect(() => {
    if (isDisabled) {
      reset({
        amount: defaultValues.amount,
        period: isString(defaultValues.period)
          ? defaultValues.period
          : getLimitPeriod(defaultValues.period)
      });
    }
  }, [isDisabled]);

  return (
    <Box direction="column" className={clsx(styles.wrapper, className)}>
      {children}

      <FormBuilder
        formConfig={{ defaultValues }}
        formProps={{
          dynamicValues: { amount, period: getLimitPeriod(period) }
        }}
        formMethods={formMethods}
        components={components}
        onSubmit={submitHandler}
        wrapperClassName={styles.form}
      />
    </Box>
  );
};
