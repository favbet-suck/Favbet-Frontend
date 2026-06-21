import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOutcomeCalculation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { SportIcon, SportIconId } from '@namespace/icons2';
import { SPORT_IDS } from '@namespace/sports';
import {
  BET_DETAILS_RESULT_COLOR,
  BET_RESULT_STATUS
} from '../../../../../../constants';
import type { BetElement } from '../../../../../../store';
import { ResultIcon } from '../ResultIcon';
import { BetDateTime } from './components/BetDateTime';
import { Bonus } from './components/Bonus';
import { OutcomeDetails } from './components/OutcomeDetails';

import styles from '../../index.module.css';

type BetCardEvent = BetElement;

type BetCardClassNames = {
  titleClass?: string;
  wrapperClass?: string;
  liveTitleClass?: string;
};

type BetCardProps = {
  event: BetCardEvent;
  cardResult?: string;
  isShowGoToEventButton?: boolean;
  classNames?: BetCardClassNames;
};

export const BetCard = ({
  event,
  cardResult,
  isShowGoToEventButton,
  classNames = {}
}: BetCardProps) => {
  const { t } = useI18n();
  const isRefunded = cardResult === BET_RESULT_STATUS.RETURN;
  const outcomeCalculation = useOutcomeCalculation();
  const isBonus = event.sportId === SPORT_IDS.BONUS;
  const {
    carditemResult = '',
    deadHeat,
    effectiveCoef,
    eventName = '',
    outcomeCoef
  } = event;
  const isDeadHeat = Number(effectiveCoef) > 1;
  const itemResultTxt = t(
    `bets.details.result.${isRefunded ? 'return' : carditemResult}`
  );
  const itemResultTxtFull = isDeadHeat
    ? `${itemResultTxt} | DEAD HEAT | ${deadHeat} ${t('web.bets.dh.winners')}`
    : itemResultTxt;

  const {
    titleClass = '',
    wrapperClass = '',
    liveTitleClass = ''
  } = classNames;

  return (
    <Box
      direction="column"
      key={event.eventId}
      className={clsx(styles.eventWrapper, wrapperClass, {
        [styles.bonus]: isBonus
      })}
    >
      <Box
        padding="s"
        align="center"
        className={clsx(styles.eventTitle, titleClass)}
      >
        <SportIcon
          className={styles.sportIcon}
          sportId={String(event.sportId) as SportIconId}
          size="s"
        />
        <AText
          breed="BU"
          size="xs"
          color="betslip_txt_color_3"
          data-role="outcome-tournament"
          className={styles.eventTitleText}
          title={`${event.sportName} | ${event.categoryName} | ${event.tournamentName}`}
        >
          {isBonus
            ? `${event.sportName}`
            : `${event.sportName} | ${event.categoryName} | ${event.tournamentName}`}
        </AText>
      </Box>
      <Box className={styles.eventTitleSecond} align="center">
        <BetDateTime
          serviceId={event.serviceId}
          eventDt={event.eventDt}
          liveTitleClass={liveTitleClass}
        />
        {!isBonus && (
          <Box className={styles.eventResult} padding="xs m" align="center">
            <AText
              breed="BU"
              size="xs"
              className={styles.eventResultText}
              data-role="outcome-status-title"
              color={
                BET_DETAILS_RESULT_COLOR[isRefunded ? 'return' : carditemResult]
              }
            >
              {itemResultTxtFull}
            </AText>
            <ResultIcon
              eventResult={isRefunded ? 'return' : carditemResult}
              size="xs"
            />
          </Box>
        )}
      </Box>

      {isBonus ? (
        <Bonus eventName={eventName} outcomeCoef={outcomeCoef} />
      ) : (
        <OutcomeDetails
          calculatedOutcome={outcomeCalculation(outcomeCoef)}
          isShowGoToEventButton={isShowGoToEventButton ?? false}
          isDeadHeat={isDeadHeat}
          event={event}
        />
      )}
    </Box>
  );
};
