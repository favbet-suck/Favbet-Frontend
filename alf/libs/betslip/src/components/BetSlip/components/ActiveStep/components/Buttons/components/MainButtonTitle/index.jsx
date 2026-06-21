import { memo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const MainButtonTitle = memo(
  ({ bet, currency, sumOutTaxes, possibleWin, isProcessing, showTaxes }) => {
    const { t } = useI18n();

    const { isShowPossibleWin = true } = useOtherSettings();

    const taxedWin = (Number(possibleWin) - Number(sumOutTaxes)).toFixed(2);

    if (isProcessing) {
      return '';
    }

    return (
      <Box direction="column" align="center">
        <AText size="m" breed="BU" data-role="betslip-place-bet-text">
          {t('web.betslip.button.placebet')}
        </AText>
        {Boolean(bet) && isShowPossibleWin && (
          <Box align="center">
            <AText
              size="m"
              transform="capitalize"
              className={styles.placeBetTitlePossible}
              data-role="betslip-possible-win"
            >
              {t(
                `web.betslip.button.${showTaxes ? 'taxedWin' : 'possiblewin'}`
              )}
            </AText>
            <Amount
              data-role="betslip-possible-win-numbers"
              amount={`${showTaxes ? taxedWin : possibleWin} ${currency}`}
              noFormattedAmount={showTaxes ? taxedWin : possibleWin}
              currentAmountSize="m"
              convertedAmountSize="m"
              currentAmountColor="btn_primary_txt_color_1"
              convertedAmountColor="btn_primary_txt_color_1"
              currentAmountBreed="B"
              currentCurrencyBreed="B"
            />
          </Box>
        )}
      </Box>
    );
  }
);
