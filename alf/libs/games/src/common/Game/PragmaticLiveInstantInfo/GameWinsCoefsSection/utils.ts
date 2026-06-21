import { v4 as uuid } from 'uuid';

const winCoefSizes = [
  {
    range: [1, 2],
    size: 'xs'
  },
  {
    range: [2, 5],
    size: 's'
  },
  {
    range: [5, 10],
    size: 'm'
  },
  {
    range: [10, 20],
    size: 'l'
  },
  {
    range: [20, Infinity],
    size: 'xl'
  }
];

const getWinCoefSize = (winCoef: number) => {
  return (
    winCoefSizes.find(
      ({ range }) => Number(winCoef) >= range[0] && Number(winCoef) < range[1]
    )?.size || 'xs'
  );
};

const formatWinCoef = (winCoef: number, maxLength: number) => {
  let formattedNum = winCoef.toFixed(2);

  if (formattedNum.length > maxLength) {
    formattedNum = winCoef.toFixed(1);
  }

  // If still longer than maxLength characters, remove decimal part entirely
  if (formattedNum.length > maxLength) {
    formattedNum = Math.round(winCoef).toString();
  }

  // If even the integer part is longer than maxLength characters, just take the first maxLength characters
  return formattedNum.length > maxLength
    ? formattedNum.slice(0, maxLength)
    : formattedNum;
};

export const preparePragmaticGameResults = (
  results: number[] = [],
  winCoefMaxLength: number
) =>
  results
    ?.filter((res) => res)
    .slice(0, 5)
    .map((result) => ({
      winCoef: formatWinCoef(result, winCoefMaxLength),
      coefSize: getWinCoefSize(result),
      id: uuid()
    })) || [];
