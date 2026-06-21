import { FC, useCallback } from 'react';
import { Box } from '@alf/uikit';
import { FormBuilder, useFormMethods } from '@namespace/forms';
import { getLimitPeriod, PERIODS } from '@namespace/responsible-gambling';
import { UserLimitPeriod } from '../../types';
import useLimitFormFields from './hooks/useLimitFormFields';

import styles from './index.module.css';

type LimitFormProps = {
  onSubmit: (data: UserLimitPeriod) => void;
  currency: string;
  period?: number | string;
  amount?: number | string;
  className: string;
};

const LimitForm: FC<LimitFormProps> = ({
  onSubmit,
  currency,
  period = PERIODS.DAY,
  amount,
  className = ''
}) => {
  const defaultValues = {
    amount,
    period
  };
  const formMethods = useFormMethods({ defaultValues });

  const { watch } = formMethods;

  const submitHandler = useCallback(
    (data: UserLimitPeriod) => {
      onSubmit(data);
    },
    [onSubmit]
  );

  const components = useLimitFormFields({
    currency,
    isDisabledSubmit: !watch('amount')
  });

  return (
    <Box direction="column" className={`${styles.wrapper} ${className}`}>
      <FormBuilder
        formConfig={{ defaultValues }}
        formProps={{
          dynamicValues: {
            amount,
            period: getLimitPeriod(period)
          }
        }}
        formMethods={formMethods}
        components={components}
        onSubmit={submitHandler}
        wrapperClassName={styles.form}
      />
    </Box>
  );
};

export default LimitForm;
