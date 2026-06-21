import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import {
  PREWAGER_BONUS_TYPE,
  progressBarStates,
  PWS_BONUS_TYPE
} from '@namespace/bonuses';
import { useCurrencyConvertation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const PREWAGER_BONUS_TYPES = [PREWAGER_BONUS_TYPE, PWS_BONUS_TYPE];

export const ProgressTitle = ({ bonus, status, isBonusDetails }) => {
  const { t } = useI18n();
  const {
    currency,
    outputBetTotal,
    outputMaxTotal,
    bonusType,
    wageredPercent
  } = bonus;
  const valuePercent = useMemo(() => {
    const value = (outputBetTotal / outputMaxTotal) * 100;
    return value >= 100 ? 100 : value.toFixed(2);
  }, [outputBetTotal, outputMaxTotal]);

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const { amounts: convertedAmount, currency: convertedCurrency } =
    getConvertedAmount({
      amount: `${outputBetTotal}`,
      additionalFormatting: true,
      currency
    });

  const size = isBonusDetails ? 's' : 'xs';

  const isPreWagerBonusType = PREWAGER_BONUS_TYPES.includes(bonusType);

  return (
    <>
      {status === progressBarStates.EXPIRED && !isPreWagerBonusType && (
        <AText breed="B" size="m" color="po_txt_color_1" align="center">
          {t('web.personaloffice.bonuses.wagered.timeOver')}
        </AText>
      )}
      <Box justify="between" className={styles.wrapper}>
        <Box>
          <AText
            breed="R"
            size={size}
            color="po_txt_color_3"
            className={styles.percentTitle}
          >
            {t(
              `web.personaloffice.bonuses.wagered.${
                isPreWagerBonusType ? 'title' : 'percent'
              }`
            )}
          </AText>
          <AText breed="B" size={size} color="po_txt_color_1">
            {isPreWagerBonusType ? (
              <AText size={size} breed="B" color="po_txt_color_1">
                {`${outputBetTotal} / ${outputMaxTotal} ${currency}`}
              </AText>
            ) : (
              t('web.personaloffice.bonuses.wagered.percent.value', [
                valuePercent,
                outputBetTotal,
                `${currency} ${
                  convertationEnabled
                    ? ` | ${convertedAmount} ${convertedCurrency}`
                    : ''
                }`
              ])
            )}
          </AText>
        </Box>
        {isPreWagerBonusType && (
          <AText size={size} breed="B" color="po_txt_color_1">
            {`${Math.floor(wageredPercent)}%`}
          </AText>
        )}
      </Box>
    </>
  );
};
