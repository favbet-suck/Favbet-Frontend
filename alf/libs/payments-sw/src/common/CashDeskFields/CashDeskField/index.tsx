import { useCallback, useEffect, useState } from 'react';
import { CommonLoader } from '@namespace/common';
import { SelectField } from '@namespace/forms';
import { getCashdesks } from '../../../api/getCashdesks';

interface CashDeskFieldProps {
  walletHash: string;
  amount: string;
  language: string;
  cityId: string;
  isLoading: boolean;
  placeholder: string;
  maxCashDesk: number;
  [key: string]: unknown;
}

export const CashDeskField: React.FC<CashDeskFieldProps> = ({
  walletHash,
  amount,
  language,
  cityId,
  isLoading,
  placeholder,
  maxCashDesk,
  ...rest
}) => {
  const [cashdesks, setCashdesks] = useState<
    Array<{ value: string; name: string }>
  >([]);
  const [isFetching, setIsFetching] = useState(false);
  const loadCashdesks = useCallback(() => {
    setIsFetching(true);
    getCashdesks({
      walletHash,
      language,
      cityId,
      amount
    })
      .then((data) => {
        const cd = data.filter(
          ({ id }: { id: number }) =>
            id > 0 && (maxCashDesk ? id < maxCashDesk : true)
        );

        setCashdesks(
          cd.map(({ id, address }: { id: number; address: string }) => ({
            value: String(id),
            name: address
          }))
        );
      })
      .finally(() => setIsFetching(false));
  }, [amount, cityId, language, maxCashDesk, walletHash]);

  useEffect(() => {
    if (!cityId && cashdesks.length) {
      setCashdesks([]);
    }
  }, [cashdesks.length, cityId]);

  useEffect(() => {
    loadCashdesks();
  }, [loadCashdesks]);

  if (isLoading || isFetching) {
    return <CommonLoader />;
  }

  return (
    <SelectField options={cashdesks} placeholder={placeholder} {...rest} />
  );
};
