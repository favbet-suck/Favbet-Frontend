import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { PREWAGER_BONUS_TYPE, progressBarStates } from '@namespace/bonuses';
import { useCurrencyConvertation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const ProgressTitle = ({ bonus, status, isBonusDetails }) => {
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

  return (
    <>
      {status === progressBarStates.EXPIRED &&
        bonusType !== PREWAGER_BONUS_TYPE && (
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
                bonusType === PREWAGER_BONUS_TYPE ? 'title' : 'percent'
              }`
            )}
          </AText>
          <AText breed="B" size={size} color="po_txt_color_1">
            {bonusType === PREWAGER_BONUS_TYPE ? (
              <AText size={size} breed="B" color="po_txt_color_1">
                <span className={styles.outputText}>
                  {outputBetTotal} / {outputMaxTotal}
                </span>
                {` ${currency}`}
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
        {bonusType === PREWAGER_BONUS_TYPE && (
          <AText
            size={size}
            breed="B"
            color="po_txt_color_1"
            className={styles.percentWrapper}
          >
            {Math.floor(wageredPercent)}
            <span className={styles.percent}>%</span>
          </AText>
        )}
      </Box>
    </>
  );
};

export default ProgressTitle;
