import { AText, Box } from '@alf/uikit';
import { VERMANTIA_SPORT_ID } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BET_TYPES, BONUS_SPORT_ID } from '../../../../constants';
import { BetEventDetailsProps } from '../types';

import styles from './index.module.css';

export const BetEventDetails = ({
  sportId,
  sportName,
  categoryName,
  tournamentName,
  eventDt,
  cardType,
  className = '',
  fixed = false,
  outcomeName
}: BetEventDetailsProps) => {
  const isBonus = sportId === BONUS_SPORT_ID;
  const { f, t } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const eventDate = eventDt
    ? f
        .getDateTime({ date: eventDt * 1000 }) // convert to milliseconds
        .toFormat(
          `${DATE_FORMATS_TYPES.BETS_HISTORY_DATE} ${DATE_FORMATS_TYPES.BETS_HISTORY_TIME}`
        )
    : '';
  const showFixed =
    fixed &&
    cardType &&
    [BET_TYPES.SYSTEM, BET_TYPES.MULTI_SYSTEM].includes(Number(cardType));

  const itemName = isBonus
    ? outcomeName
    : `${sportName} | ${categoryName}${
        sportId !== VERMANTIA_SPORT_ID ? ` | ${tournamentName}` : ''
      } | ${eventDate}`;

  return (
    <Box className={className}>
      {showFixed && (
        <Box className={styles.fixed}>{t('bets.betsDetails.table.fix')}</Box>
      )}
      <AText breed="R" size="s" color="po_txt_color_3">
        {itemName}
      </AText>
    </Box>
  );
};
