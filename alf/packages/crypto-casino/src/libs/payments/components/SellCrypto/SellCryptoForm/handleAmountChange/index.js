export const handleAmountChange = (e) => {
  const { target } = e;
  const amountValue = target.value;

  if (amountValue.endsWith('.') || amountValue.endsWith(',')) {
    return e;
  }

  const originalDelimiter = amountValue.includes(',') ? ',' : '.';
  const normalized = amountValue.replace(',', '.');

  const numericValue = parseFloat(normalized);

  if (Number.isNaN(numericValue)) {
    return e;
  }

  const lengthLimit = 8;

  if (normalized.includes('.')) {
    const [integerPart, fractionPart = ''] = normalized.split('.');
    if (fractionPart.length > lengthLimit) {
      const truncatedFraction = fractionPart.slice(0, lengthLimit);
      let newValue = `${integerPart}.${truncatedFraction}`;

      if (originalDelimiter === ',') {
        newValue = newValue.replace('.', ',');
      }

      target.value = newValue;
    }
  }

  return e;
};
