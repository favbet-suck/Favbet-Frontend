import { useGetNumberOfDecimalPlaces } from '../useGetNumberOfDecimalPlaces';

type GetFormattedAmountFn = (amount: number | string) => string;

export const useGetFormattedAmount = (): GetFormattedAmountFn => {
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  return (amount) => Number(amount).toFixed(numberOfDecimalPlaces);
};
