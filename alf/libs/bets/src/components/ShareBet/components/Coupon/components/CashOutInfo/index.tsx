import React from 'react';
import { AText, Box } from '@alf/uikit';
import { useSiteSettings } from '@namespace/cms';
import { CURRENCY_CODE_TO_SYMBOL } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { BET_RESULT_STATUS } from '../../../../../../constants';
import { formatPayoutAmount } from './utils';

import style from './index.module.css';

type CashOutInfoProps = {
  cardCurrency: string;
  cardSumIn: string;
  cardSumOut: string;
  cardSumWin: string;
  cardResult: string;
};

export const CashOutInfo = ({
  cardCurrency,
  cardSumIn,
  cardSumOut,
  cardSumWin,
  cardResult
}: CashOutInfoProps) => {
  const { t } = useI18n();
  const {
    otherSettings: {
      userSettings: { isShowShareBetTaxInfo }
    }
  } = useSiteSettings();
  const formatedCurrentCurrency = (
    CURRENCY_CODE_TO_SYMBOL as Record<string, string>
  )[cardCurrency];

  return (
    <div className={style.cashOutInfo}>
      <Box flex="1">
        <div className={style.info}>
          <AText breed="RU" size="m" color="po_txt_color_1">
            {t('bets.betsSport.betsHistory.stake')}
          </AText>
          <AText breed="BU" size="l" color="po_txt_color_1">
            {parseFloat(cardSumIn).toFixed(2)} {formatedCurrentCurrency}
          </AText>
        </div>
        <div className={style.info}>
          <AText breed="RU" size="m" color="po_txt_color_1">
            {t(
              cardResult === BET_RESULT_STATUS.UNDEFINED
                ? 'bets.betsDetails.info.toWin'
                : 'bets.betsDetails.info.payoutAmount'
            )}
          </AText>
          <AText breed="BU" size="l" color="po_txt_color_1">
            {formatPayoutAmount({
              cardResult,
              cardSumWin,
              cardSumOut,
              cardCurrency: formatedCurrentCurrency
            })}
          </AText>
        </div>
      </Box>
      {isShowShareBetTaxInfo && (
        <div className={style.taxInfo}>
          <AText breed="R" size="s" color="po_txt_color_3">
            {t('web.bets.betssport.sharebet.ticket.hrtaxtxt')}
          </AText>
        </div>
      )}
    </div>
  );
};
