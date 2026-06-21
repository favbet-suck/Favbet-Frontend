import { useMemo, useState } from 'react';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { Loader } from '@namespace/common';
import { useExclusion } from '@namespace/responsible-gambling';
import { NoData } from '../../../../components/common/NoData';
import { DepositForm } from '../DepositForm';
import { PaymentsView } from '../PaymentsView';
import { DepositContext } from './context';

export const Deposit = () => {
  const { lobby } = useGeneralRoutes();
  const { isUserSelfExcluded, isLoading } = useExclusion();
  const [isCurrenciesSelectOpen, setIsCurrenciesSelectOpen] = useState(false);

  const contextValue = useMemo(
    () => ({ isCurrenciesSelectOpen, setIsCurrenciesSelectOpen }),
    [isCurrenciesSelectOpen]
  );

  if (isLoading) {
    return (
      <Box justify="center" align="center" flexGrow="1">
        <Loader />
      </Box>
    );
  }

  if (isUserSelfExcluded) {
    return (
      <NoData
        image="general/shield_exclamation"
        titleKey="web.deposit.blocked.selfexcluded.title"
        hintKey="web.deposit.blocked.selfexcluded.subtitle"
        buttonHint="web.deposit.blocked.selfexcluded.button"
        compensateHeight="b-spacing-xxxl"
        actionUrl={lobby}
      />
    );
  }

  return (
    <DepositContext.Provider value={contextValue}>
      <PaymentsView withCarousel={true}>
        <DepositForm />
      </PaymentsView>
    </DepositContext.Provider>
  );
};
