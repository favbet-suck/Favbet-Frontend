import { FC, useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import {
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType,
  progressBarStates
} from '@namespace/bonuses';
import { useCurrencyConvertation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

type ProgressTitleType = {
  bonus:
    | DoubleNormalizedBsBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmFundsBonusType;
  status: string;
};

const ProgressTitle: FC<ProgressTitleType> = ({ bonus, status }) => {
  const { t } = useI18n();
  const {
    currency,
    outputBetTotal,
    outputMaxTotal,
    isBsBonus,
    wageredPercent
  } = bonus;

  const valuePercent = useMemo(() => {
    const value = (Number(outputBetTotal) / Number(outputMaxTotal)) * 100;
    return value >= 100 ? 100 : value.toFixed(2);
  }, [outputBetTotal, outputMaxTotal]);

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const { amounts: convertedAmount, currency: convertedCurrency } =
    getConvertedAmount({
      amount: `${outputBetTotal}`,
      additionalFormatting: true,
      currency
    });

  return (
    <>
      {status === progressBarStates.EXPIRED && !isBsBonus && (
        <AText breed="B" size="m" color="po_txt_color_1" align="center">
          {t('web.personaloffice.bonuses.wagered.timeOver')}
        </AText>
      )}
      <Box>
        <AText
          breed="R"
          size="xs"
          color="po_txt_color_3"
          className={styles.percentTitle}
        >
          {t(
            `web.personaloffice.bonuses.wagered.${
              isBsBonus ? 'title' : 'percent'
            }`
          )}
        </AText>
        <AText breed="B" size="xs" color="po_txt_color_1">
          {isBsBonus ? (
            <>
              <AText size="xs" breed="B" color="po_txt_color_1">
                {outputBetTotal}
              </AText>
              <AText size="xs" breed="B" color="po_txt_color_1">
                {` /${outputMaxTotal} ${currency} (${Math.floor(
                  Number(wageredPercent)
                )}%)`}
              </AText>
            </>
          ) : (
            t('web.personaloffice.bonuses.wagered.percent.value', [
              valuePercent,
              Number(outputBetTotal),
              `${currency} ${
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
