import { useEffect, useState } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { getBettingTips } from '../../../../../api/getBettingTips';
import { useGetPathParams } from '../../../../../hooks/useGetPathParams';
import { BettingTip } from '../../../../../types/bettingTip';

export const useBettingTips = () => {
  const { language } = useI18n();
  const { eventId } = useGetPathParams();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [bettingTips, setBettingTips] = useState<BettingTip[]>([]);

  useEffect(() => {
    (async () => {
      setIsLoading(true);

      const [error, response] = await asyncAttempt(getBettingTips, {
        eventId,
        language
      });

      setBettingTips(error ? [] : response.data?.items);
      setIsLoading(false);
    })();
  }, [eventId, language]);

  return {
    isLoading,
    bettingTips
  };
};
