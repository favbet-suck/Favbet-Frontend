import { checkPhone } from '../../../../api';

export type TypeMinLengthCheckArgs = {
  length: number;
  value: string;
  message: string;
};

type TypeDisplayError = Error & {
  displayMessage?: string;
};

function minLengthAndCheckPhone({
  length,
  value,
  message
}: TypeMinLengthCheckArgs) {
  const isLengthValid = value.length >= length;

  if (isLengthValid) {
    return checkPhone(value);
  }

  const error: TypeDisplayError = new Error(message);

  error.displayMessage = message;

  throw error;
}

export default minLengthAndCheckPhone;
