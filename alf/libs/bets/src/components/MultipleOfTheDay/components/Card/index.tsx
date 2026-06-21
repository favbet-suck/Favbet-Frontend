import { AText, Box } from '@alf/uikit';
import { useSportsSettings } from '@namespace/cms';
import {
  formatTournamentTitle,
  useOutcomeCalculation
} from '@namespace/common';
import { Icon } from '@namespace/icons2';
import { SPORT_IDS } from '@namespace/sports';
import { BetEventTime } from '../../../../common/BetEventTime';
import type { BetId } from '../../../../store';

import styles from './index.module.css';

type CardProps = {
  outcome_name?: string;
  outcome_coef?: number;
  market_name?: string;
  result_type_name?: string;
  event_name?: string;
  event_dt?: number;
  sport_id?: BetId;
  tournament_name?: string;
  category_name?: string;
  isBonus?: boolean;
  index?: number;
  'data-role'?: string;
};

export const Card = ({
  outcome_name: outcomeName,
  outcome_coef: outcomeCoef,
  market_name: marketName,
  result_type_name: resultTypeName = '',
  event_name: eventName,
  event_dt: eventDt,
  sport_id: sportId = '',
  tournament_name: tournamentName = '',
  category_name: categoryName = '',
  isBonus,
  index,
  'data-role': dataRole
}: CardProps) => {
  const outcomeToFixed = outcomeCoef?.toFixed(2);
  const tournamentTitle = formatTournamentTitle({
    isShowCategoryName: true,
    isShowTournamentName: true,
    categoryName,
    tournamentName,
    sportId,
    separator: '|'
  });

  const { showPercentageForMultipleDay = true } = useSportsSettings();
  const outcomeCalculation = useOutcomeCalculation();

  const isMultipleOfTheDay = isBonus && sportId === SPORT_IDS.BONUS;

  return (
    <Box
      data-role={dataRole}
      className={styles.card}
      bottom="xs"
      direction="column"
    >
      {!isBonus && (
        <Box className={styles.header} align="center">
          <Box className={styles.tournament} left="s" right="l">
            <AText breed="RU" size="s" color="betslip_txt_color_1">
              {tournamentTitle}
            </AText>
          </Box>
        </Box>
      )}
      <Box
        className={`${styles.content} ${
          isBonus ? styles.infoBonusContent : ''
        }`}
      >
        <Box
          className={`${styles.info}`}
          align={isBonus ? 'center' : 'start'}
          direction={isBonus ? 'row' : 'column'}
        >
          {!isBonus && (
            <Box className={styles.participants} bottom="s">
              <Box className={styles.general}>
                <Box size="s" top="xs" bottom="xs" left="s" right="s">
                  <AText
                    className={styles.nameContainer}
                    size="s"
                    color="betslip_txt_color_3"
                  >
                    {eventName}
                  </AText>
                </Box>
              </Box>
              <BetEventTime eventDt={eventDt} />
            </Box>
          )}
          <Box align="center" className={styles.infoContent}>
            <Box right="xs">
              <Icon
                data-role={dataRole}
                className={styles.sportIcon}
                size="s"
                color={isBonus ? 'accent_color_3' : 'betslip_txt_color_1'}
                name={`icons/sport/id-${sportId}`}
              />
            </Box>
            <Box direction="column">
              <AText
                data-role={`card-${index}-outcome-name`}
                className={styles.outcomeName}
                color="betslip_txt_color_1"
                breed="R"
                size="s"
              >
                {sportId !== SPORT_IDS.BONUS
                  ? `${marketName} / ${resultTypeName} ${outcomeName}`
                  : eventName}
              </AText>
              {isMultipleOfTheDay && !showPercentageForMultipleDay ? null : (
                <AText
                  className={styles.marketName}
                  color="betslip_txt_color_1"
                  breed="B"
                  size="s"
                >
                  {sportId !== SPORT_IDS.BONUS
                    ? eventName
                    : `${marketName} / ${resultTypeName} ${outcomeName}`}
                </AText>
              )}
            </Box>
          </Box>
        </Box>
        <Box className={styles.controls} align="center" justify="end">
          <AText size="l" breed="B" color="betslip_txt_color_2">
            {outcomeCalculation(outcomeToFixed)}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
