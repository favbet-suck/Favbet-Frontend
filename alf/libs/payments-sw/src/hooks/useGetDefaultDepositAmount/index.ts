import {
  FE_TEST_OPTIONS_VARIANTS,
  FE_TESTS_VARIANTS,
  useFETest
} from '@namespace/ab-test';
import { useIsCurrencyUahAndNotVipUser } from '../useIsCurrencyUahAndNotVipUser';

export const useGetDefaultDepositAmount = (
  defaultAmount: string | number | null
) => {
  const variant = useFETest(FE_TESTS_VARIANTS.PRESET_DEPOSIT_UAH);
  const isCurrencyUahAndNotVipUser = useIsCurrencyUahAndNotVipUser();

  return isCurrencyUahAndNotVipUser &&
    variant === FE_TEST_OPTIONS_VARIANTS.VARIANT_B
    ? '500'
    : defaultAmount;
};
