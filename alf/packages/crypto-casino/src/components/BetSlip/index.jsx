import clsx from 'clsx';
import { Overlay } from '@alf/uikit';
import { BetSlip as BetSlipOriginal } from '@namespace/betslip';
import { useBetslipStore } from '@namespace/betslip/src/store';
import { Loader } from '@namespace/common';
import { useExclusion } from '@namespace/responsible-gambling';
import { NoData } from '../common/NoData';

import styles from './index.module.css';

export const BetSlip = ({ config, isBetSlipOpen }) => {
  const { isLoading, isUserSelfExcluded } = useExclusion();

  const fastBet = useBetslipStore('fastBet');

  if (isLoading) {
    return (
      <Overlay classNames={{ wrapperClass: styles.loadingWrapper }}>
        <Loader />
      </Overlay>
    );
  }

  if (isUserSelfExcluded) {
    return (
      <NoData
        image="general/shield_exclamation"
        titleKey="web.betslip.blocked.selfexcluded.title"
        hintKey="web.betslip.blocked.selfexcluded.subtitle"
        className={clsx(
          styles.selfExcludedNotification,
          fastBet && styles.fastBetSelfExcludedNotification
        )}
      />
    );
  }

  return (
    <BetSlipOriginal
      config={config}
      isBetSlipOpen={isBetSlipOpen}
      classNames={{
        container: styles.container
      }}
    />
  );
};
