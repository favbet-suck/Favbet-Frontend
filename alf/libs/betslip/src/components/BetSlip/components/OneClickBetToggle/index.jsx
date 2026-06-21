import { useCallback, useEffect } from 'react';
import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { betslipActions, useBetslipStore } from '../../../../store';

import styles from './index.module.css';

const { ONE_CLICK_BET } = betslipActions;

const OneClickBetToggle = ({ errors, showOneClickBet, isFreeToPlayUser }) => {
  const { t } = useI18n();
  const isOneClickBet = useBetslipStore('isOneClickBet');

  const onToggleOneClickBet = useCallback(() => {
    logAction(LOG_ACTIONS.ONE_CLICK_BET, {
      action: isOneClickBet ? 'disable' : 'enable'
    });

    ONE_CLICK_BET();
  }, [isOneClickBet]);

  useEffect(() => {
    // showOneClickBet must be false on mobile devices
    if (
      isOneClickBet &&
      (Boolean(errors?.length) || !showOneClickBet || !isFreeToPlayUser)
    ) {
      ONE_CLICK_BET();
    }
  }, [errors?.length, isOneClickBet, showOneClickBet, isFreeToPlayUser]);

  return (
    <div data-role="sports-oneClickBet" className={styles.wrapper}>
      <Box align="center" justify="end" className={styles.betSlipHeaderWrapper}>
        <Box align="center">
          <ToggleCheckbox
            checked={isOneClickBet}
            onChange={onToggleOneClickBet}
          />
          <AText
            size="m"
            breed="B"
            className={`${styles.oneClickBetText} ${
              isOneClickBet ? styles.active : ''
            }`}
          >
            {t('betslip.message.empty.oneClick')}
          </AText>
        </Box>
      </Box>
    </div>
  );
};

export default OneClickBetToggle;
