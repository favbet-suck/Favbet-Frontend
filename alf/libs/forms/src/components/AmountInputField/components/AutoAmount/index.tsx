import {
  type ATextBreedProps,
  Box,
  Button,
  type ButtonActionTypes,
  type ButtonIndents,
  type ButtonSize
} from '@alf/uikit';
import { Amount } from '@namespace/common/src/common/Amount';

import styles from './index.module.css';

type AutoAmountProps = {
  name: string;
  amounts?: number[];
  initialAmount?: number | string;
  setValue: (value: number) => void;
  wrapperClassName?: string;
  buttonClassName?: string;
  isDisabled?: boolean;
  currency?: string;
  buttonSize?: ButtonSize;
  intent?: ButtonIndents;
  actionType?: ButtonActionTypes;
  amountBreed?: ATextBreedProps;
};

const AutoAmount = ({
  name,
  amounts = [],
  initialAmount = 0,
  setValue,
  wrapperClassName = '',
  buttonClassName = '',
  isDisabled = false,
  currency = '',
  buttonSize = 's',
  intent = 'secondary',
  actionType = 'color3',
  amountBreed = 'B'
}: AutoAmountProps) => {
  const setAmount = (amount: number) => {
    setValue((parseInt(String(initialAmount), 10) || 0) + amount);
  };

  return (
    <Box className={wrapperClassName}>
      {amounts.map((amount) => (
        <Button
          intent={intent}
          actionType={actionType}
          size={buttonSize}
          onClick={() => setAmount(amount)}
          key={`${name}-${amount}`}
          className={buttonClassName}
          disabled={isDisabled}
        >
          <Amount
            amount={`+${amount} ${currency}`}
            noFormattedAmount={amount}
            className={styles.amountWrapperClassName}
            currentAmountColor="btn_secondary_color_3"
            convertedAmountColor="input_help_txt"
            currentAmountSize="xs"
            convertedAmountSize="xs"
            currentAmountBreed={amountBreed}
            noAdditionalStyling={true}
          />
        </Button>
      ))}
    </Box>
  );
};

export default AutoAmount;
