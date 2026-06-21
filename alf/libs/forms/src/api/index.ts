import { get } from '@namespace/helpers';

type CurrencyResponse = {
  response: string[];
};

export const getCurrencyRegistration = ({ country }: { country: string }) =>
  get<CurrencyResponse>(
    `/accounting/api/v1/lists/currencies-for-registration?country=${country}`
  ).then(({ response }) => response);

export const getServicesCurrencyRegistration = ({
  country,
  currency
}: {
  country: string;
  currency: string;
}) =>
  get<CurrencyResponse>(
    `/accounting/api/v1/lists/services-for-registration?country=${country}&currency=${currency}`
  ).then(({ response }) => response);
