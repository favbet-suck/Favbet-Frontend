export const convertAmountToNumber = (formattedAmount = '') => {
  const numberWithoutFormat = formattedAmount
    .replace(/\s/g, '')
    .replace(/[.,](?=[^.,]*[.,])/g, '')
    .replace(',', '.');
  return Number(numberWithoutFormat);
};
