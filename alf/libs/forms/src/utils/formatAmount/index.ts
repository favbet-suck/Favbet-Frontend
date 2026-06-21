type Options = {
  allowNull?: boolean;
};

export const formatAmount = (
  value: string,
  { allowNull = false }: Options = {}
) => {
  const trimmedValue = value.trim().replaceAll('-', '');
  const isInteger = /^\d+$/.test(trimmedValue);
  const isFloat = /^\d+[.,]\d*$/.test(trimmedValue);
  const shouldTrimLeadingZero = trimmedValue.length > 1 && isInteger;

  if (!Number.isNaN(Number(trimmedValue)) || isFloat) {
    if (shouldTrimLeadingZero) {
      return trimmedValue.replace(/^0+/, '');
    }

    if (isFloat) {
      return trimmedValue.replace(/^0+(?=\d)/, '');
    }

    if (!allowNull && isInteger && trimmedValue === '0') {
      return '';
    }
  }

  return trimmedValue;
};
