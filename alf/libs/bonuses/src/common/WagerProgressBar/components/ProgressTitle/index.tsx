import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import {
  useCurrencyConvertation,
  useGetCurrencySymbol,
  useGetFormattedAmount
} from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { progressBarStates } from '../../../../constants';
import {
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType
} from '../../../../types';

import styles from '../../index.module.css';

const ProgressTitle = ({
  bonus,
  status
}: {
  bonus:
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmFundsBonusType
    | DoubleNormalizedBsBonusType;
  status?: string;
}) => {
  const { t } = useI18n();
  const {
    currency,
    outputBetTotal,
    outputMaxTotal,
    isBsBonus,
    wageredPercent
  } = bonus;
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);
  const valuePercent = useMemo(
    () => Math.floor((Number(outputBetTotal) / Number(outputMaxTotal)) * 100),
    [outputBetTotal, outputMaxTotal]
  );

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const { amounts: convertedAmount, currency: convertedCurrency } =
    getConvertedAmount({
      amount: `${outputBetTotal}`,
      additionalFormatting: true,
      currency
    });
  const getFormattedAmount = useGetFormattedAmount();

  return (
    <>
      {status === progressBarStates.EXPIRED && !isBsBonus && (
        <AText
          breed="B"
          size="m"
          color="po_txt_color_1"
          align="center"
          data-role="progress-title-time-over"
        >
          {t('web.personaloffice.bonuses.wagered.timeOver')}
        </AText>
      )}
      <Box>
        <AText
          breed="R"
          size="s"
          color="po_txt_color_3"
          className={styles.percentTitle}
          data-role="progress-title-data-percent-label"
        >
          {t(
            `web.personaloffice.bonuses.wagered.${
              isBsBonus ? 'title' : 'percent'
            }`
          )}
        </AText>
        <AText
          breed="B"
          size="s"
          color="po_txt_color_1"
          data-role="progress-title-data-percent-amount-wrapper"
        >
          {isBsBonus ? (
            <>
              <AText
                size="s"
                breed="B"
                color="po_txt_color_1"
                data-role="progressTitleDataPercentAmount"
              >
                {Number(outputBetTotal).toFixed(2)}
              </AText>
              <AText
                size="s"
                breed="B"
                color="po_txt_color_3"
                data-role="progress-title-data-percent-amount-max"
              >
                {` /${getFormattedAmount(
                  outputMaxTotal
                )} ${currencySymbol} (${Math.floor(Number(wageredPercent))}%)`}
              </AText>
            </>
          ) : (
            t('web.personaloffice.bonuses.wagered.percent.value', [
              valuePercent,
              getFormattedAmount(outputBetTotal),
              `${currencySymbol} ${
                convertationEnabled
                  ? ` | ${convertedAmount} ${convertedCurrency}`
                  : ''
              }`
            ])
          )}
        </AText>
      </Box>
    </>
  );
};

export default ProgressTitle;
