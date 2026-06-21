import { useCallback, useEffect, useState } from 'react';
import { getIbanCards } from '@namespace/user';
import { PAYMENT_SERVICE_IDS } from '../../constants';

type IIbanCard = {
  creation_dt: string;
  verified: number;
  token: string;
  account: string;
};

type IUseIbanCards = {
  currency: string;
};

export const useIbanCards = ({ currency }: IUseIbanCards) => {
  const [ibanList, setIbanList] = useState<IIbanCard[]>([]);

  const fetchAndSetIbanList = useCallback(async () => {
    const ibanListResponse = await getIbanCards({
      payment_instrument_id: PAYMENT_SERVICE_IDS.CASHDESK[0],
      currency
    });

    setIbanList(ibanListResponse);
  }, [currency]);

  useEffect(() => {
    fetchAndSetIbanList();
  }, [fetchAndSetIbanList]);

  return ibanList;
};
