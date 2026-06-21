import { useCallback } from 'react';
import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { PrivateContent } from '@namespace/auth';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';
import { betslipActions, useBasketFields } from '../../../../../../../../store';

import styles from './index.module.css';

const { SWITCH_FREE_BET } = betslipActions;

const RiskFreeBet = () => {
  const { t } = useI18n();
  const { riskFreeBonusDetails } = useGeneralRoutes();
  const { isDesktop } = useDeviceStore();
  const {
    freerisk_id: freeRiskBonusId,
    freerisk_amount: freeRiskAmount,
    freerisk_card: freeRiskCard = false,
    freerisk_used: freeRiskUsed = false,
    freerisk_bet: freeRiskBet = false,
    currency
  } = useBasketFields([
    'freerisk_id',
    'freerisk_amount',
    'freerisk_card',
    'freerisk_used',
    'freerisk_bet',
    'currency'
  ]);
  const { isShowRiskFreeToggleAlways = false } = useOtherSettings();
  const isRiskFreeEnable = freeRiskBet && freeRiskCard;
  const isShowToggle = isShowRiskFreeToggleAlways
    ? freeRiskBet
    : freeRiskBonusId && freeRiskCard;

  const switchFreeBetHandler = useCallback(
    () => SWITCH_FREE_BET().catch(console.log),
    []
  );

  return (
    <PrivateContent>
      {isShowToggle && (
        <Box
          align="center"
          justify="between"
          bottom="m"
          top={isDesktop ? 'm' : '0'}
          className={styles.container}
        >
          <Box align="center">
            <ToggleCheckbox
              onChange={switchFreeBetHandler}
              checked={freeRiskUsed}
              disabled={isShowRiskFreeToggleAlways && !isRiskFreeEnable}
            />
            <Box direction="column">
              <AText
                className={styles.riskFreeBetText}
                size="m"
                breed="B"
                color="betslip_txt_color_1"
              >
                {t('betslip.freeBet')}
              </AText>
              <AText
                className={styles.riskFreeBetText}
                size="s"
                breed="R"
                color="input_help_txt"
              >
                {t('web.betslip.upto', [freeRiskAmount, currency])}
              </AText>
            </Box>
          </Box>
          {Boolean(riskFreeBonusDetails) && freeRiskBonusId && (
            <LocalizedNavLink
              className={styles.detailsLink}
              to={`${riskFreeBonusDetails}/${freeRiskBonusId}`}
            >
              {t('betslip.freeBet.details')}
            </LocalizedNavLink>
          )}
        </Box>
      )}
    </PrivateContent>
  );
};

export default RiskFreeBet;
