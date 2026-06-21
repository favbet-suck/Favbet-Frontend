import { useEffect } from 'react';
import { useABSegments } from '@namespace/ab-test';
import { useGetRecommendedDepositAmount } from '../useGetRecommendedDepositAmount';

const RECOMMENDED_DEPOSIT_SEGMENT_ID = 999999; // segmentName = 'recommended-deposit' should be updated to it's segmentId from BackOffice

export const useRecommendedDepositAmount = () => {
  const { includedVariant } = useABSegments(RECOMMENDED_DEPOSIT_SEGMENT_ID);

  const { getRecommendedDepositAmount } = useGetRecommendedDepositAmount();

  useEffect(() => {
    if (includedVariant) {
      getRecommendedDepositAmount();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [includedVariant]);
};
