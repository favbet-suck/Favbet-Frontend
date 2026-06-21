import { FORM_VALIDATION_TYPES } from '@namespace/forms';

type AmountValidationParams = {
  isRequired?: boolean;
  isIntegers: boolean;
  minAmount?: number | string;
  minAmountMessage: string;
  maxAmount?: number | string;
  maxAmountMessage: string;
};

export const createAmountFieldValidationTypes = ({
  isRequired = true,
  isIntegers,
  minAmount,
  minAmountMessage,
  maxAmount,
  maxAmountMessage
}: AmountValidationParams) => {
  const amountValidation = {
    type: FORM_VALIDATION_TYPES.AMOUNT,
    parameters: [
      isIntegers,
      minAmount,
      minAmountMessage,
      maxAmount,
      maxAmountMessage
    ]
  };
  const validationTypes = [];

  if (isRequired) {
    validationTypes.push(FORM_VALIDATION_TYPES.REQUIRED);
  }

  validationTypes.push(amountValidation);

  return validationTypes;
};
