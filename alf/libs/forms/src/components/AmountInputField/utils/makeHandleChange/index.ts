import { isString } from 'lodash-es';
import { MakeHandleChangeParams } from './types';

export const makeHandleChange =
  ({
    truncateAfterAmount,
    formatAmount,
    formatRules,
    onlyIntegers,
    formatInputToInteger,
    onChange,
    customHandleChange
  }: MakeHandleChangeParams) =>
  (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { target } = e;

    if (isString(target.value)) {
      if (truncateAfterAmount && +target.value > truncateAfterAmount) {
        const truncatedValue = target.value.trim().slice(0, -1);

        target.value = truncatedValue;
      } else {
        target.value = formatAmount(target.value, {
          allowNull: formatRules.allowNull
        });
      }

      if (onlyIntegers) {
        target.value = formatInputToInteger(target.value);
      }
    }
    onChange(customHandleChange(e));
  };
