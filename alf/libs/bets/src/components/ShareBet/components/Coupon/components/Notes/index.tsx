import React from 'react';
import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import style from './index.module.css';

export const Notes = () => {
  const { t } = useI18n();

  return (
    <div className={style.notes}>
      <AText breed="R" size="s" color="betslip_txt_color_1" align="center">
        {t('web.bets.betssport.sharebet.ticket.coeffixedtxt')}
      </AText>
      <AText
        className={style.legalText}
        breed="R"
        size="xs"
        color="betslip_txt_color_1"
        align="center"
      >
        {t('web.bets.betsSport.sharebet.ticket.legaltxt')}
      </AText>
    </div>
  );
};
