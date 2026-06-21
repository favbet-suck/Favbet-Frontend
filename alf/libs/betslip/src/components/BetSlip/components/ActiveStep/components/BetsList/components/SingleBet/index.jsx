import { useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { propEq } from 'ramda';
import { AText, Box, Checkbox } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
// eslint-disable-next-line @alf/loop-deps
import {
  BetEventTime,
  convertOutcome,
  convertOutcomeName,
  ODDS_TYPE_MAP,
  SERVICE_IDS,
  SERVICE_IDS_TYPES_MAP
} from '@namespace/bets';
import { useGeneralRoutes, useSportsSettings } from '@namespace/cms';
import {
  formatTournamentTitle,
  useOutcomeCalculation
} from '@namespace/common';
import { removeSessionStorageItem } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { BETSLIP_DUPLICATE_OUTCOME_ERROR } from '../../../../../../../../constants';
import { betslipActions, useBetslipStore } from '../../../../../../../../store';
import BetSlipButton from '../../../../../BetSlipButton';
import { BetEventName } from './components/BetEventName';
import BetTournament from './components/BetTournament';
import { Messages } from './components/Message';

import styles from './index.module.css';

const { DELETE_FROM_STORE, FIX_SYSTEM, CHECK_OUTCOME, SHOW_PREORDER } =
  betslipActions;

const SingleBet = ({
  index,
  outcome,
  betsLength,
  isConvertOutcomeName,
  isShowEventGroup,
  isShowCategoryName,
  isShowTournamentName,
  isShowActiveCheckbox = true,
  isShowFixButton = true
}) => {
  const outcomeCalculation = useOutcomeCalculation();
  const { t } = useI18n();
  const { oddsType, errors, isProcessing, fastBet } = useBetslipStore([
    'oddsType',
    'errors',
    'isProcessing',
    'fastBet'
  ]);
  const {
    outcome_id: outcomeId,
    market_name: marketName,
    result_type_name: resultTypeName,
    tournament_name: tournamentName,
    outcome_name: outcomeName,
    outcome_coef: outcomeCoef,
    sport_id: sportId,
    sport_name: sportName,
    category_name: categoryName,
    service_id: serviceId,
    market_template_id: marketTemplateId,
    event_group: eventGroup,
    event_id: eventId,
    event_dt: eventDt,
    choose,
    fixed,
    isCoefDown,
    isCoefUp,
    isBonus,
    isSuspended,
    event_name: eventName
  } = outcome;
  const { cyberSport } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();
  let outcomeToFixed = outcomeCoef?.toFixed(2);
  if (
    oddsType !== ODDS_TYPE_MAP.DECIMAL &&
    oddsType !== ODDS_TYPE_MAP.MALAYSIAN
  ) {
    outcomeToFixed = convertOutcome(outcomeCoef, marketTemplateId, oddsType);
  }

  const { showPercentageForMultipleDay = true } = useSportsSettings();

  const tournamentTitle = formatTournamentTitle({
    isShowCategoryName,
    isShowTournamentName,
    categoryName,
    tournamentName,
    sportId,
    separator: '|'
  });

  const deleteBet = useCallback(() => {
    removeSessionStorageItem('ShareBetOutcomesCount');
    if (isProcessing) {
      return null;
    }
    if (betsLength === 1) {
      SHOW_PREORDER(false);
    }
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_OUTCOME_DELETE,
      attributes: {
        entry_point: 'betslip',
        event_id: eventId,
        event_name: eventName,
        sport_id: sportId,
        sport_name: sportName
      },
      isMatchPath: true,
      additionalRoutes: { cybersport: cyberSport }
    });
    logAction(LOG_ACTIONS.OUTCOME_DELETE, {
      outcomeId
    });
    DELETE_FROM_STORE({
      bets: [
        {
          serviceId,
          eventId,
          outcomeId
        }
      ]
    }).catch(console.error);

    return null;
  }, [
    betsLength,
    serviceId,
    eventId,
    outcomeId,
    SHOW_PREORDER,
    DELETE_FROM_STORE,
    isProcessing
  ]);

  const fixHandle = useCallback(() => FIX_SYSTEM(outcomeId), [outcomeId]);

  const isLive = serviceId === SERVICE_IDS[SERVICE_IDS_TYPES_MAP.LIVE];

  const checkHandle = useCallback(() => CHECK_OUTCOME(outcomeId), [outcomeId]);

  const isDuplicateOutcome = errors[outcomeId]?.some(
    propEq(BETSLIP_DUPLICATE_OUTCOME_ERROR, 'c')
  );

  const showOverlay = useMemo(
    () => !choose || (errors[outcomeId] && !isDuplicateOutcome),
    [choose, errors, isDuplicateOutcome, outcomeId]
  );

  return (
    <Box
      data-role="single-bet-wrapper"
      direction="column"
      className={clsx(
        styles.root,
        isBonus && styles.isBonus,
        fastBet && styles.fastBet
      )}
    >
      {(isShowTournamentName || isShowCategoryName) && !isBonus && (
        <BetTournament sportId={sportId} tournamentTitle={tournamentTitle} />
      )}
      {!isBonus && (
        <Box className={styles.betEventName} justify="between" gap="s">
          <Box>
            <BetEventName
              isError={isDuplicateOutcome}
              live={isLive}
              name={eventName}
              eventGroup={isShowEventGroup && eventGroup}
            />
            <BetEventTime eventDt={eventDt} />
          </Box>
          <Box
            className={styles.closeIconWrapper}
            align="center"
            data-role="betslip-event-button-delete"
          >
            <Icon
              onClick={deleteBet}
              size="xs"
              color="betslip_txt_color_4"
              name="icons/general/action/close"
            />
          </Box>
        </Box>
      )}
      <Box
        data-role="single-bet-event"
        justify="between"
        align="center"
        className={clsx(
          styles.betName,
          !isShowActiveCheckbox && styles.betNameExtraPaddings
        )}
      >
        <Box align="center">
          {!isBonus ? (
            isShowActiveCheckbox && (
              <Box
                align="center"
                justify="end"
                right="s"
                className={styles.checkboxWrapper}
              >
                <Checkbox
                  className={styles.checkboxWrapper}
                  classNames={{
                    checkboxClassName: styles.checkboxClassName,
                    checkedClassName: styles.checkedClassName,
                    labelClassName: styles.labelClassName
                  }}
                  checked={choose}
                  disabled={isProcessing}
                  onChange={checkHandle}
                  size="s"
                  data-role="betslip-event-checkbox"
                />
              </Box>
            )
          ) : (
            <Icon
              name="icons/sport/id-81"
              color="accent_color_3"
              size="s"
              className={styles.bonusIcon}
              data-role="betslip-single-bet-bonus-icon"
            />
          )}
          <Box direction="column">
            <AText
              className={styles.participantText}
              size="s"
              color="betslip_txt_color_1"
              data-role="betslip-event-title"
            >
              {!isBonus ? `${marketName} / ${resultTypeName}` : eventName}
            </AText>
            {isBonus && !showPercentageForMultipleDay ? null : (
              <AText
                size="s"
                color="betslip_txt_color_1"
                breed="B"
                data-role="betslip-event-outcome-name"
              >
                {isConvertOutcomeName
                  ? convertOutcomeName(outcomeName, true)
                  : outcomeName}
              </AText>
            )}
          </Box>
        </Box>
        <Box flex="0 0 auto" direction="column" align="end">
          {isSuspended ? (
            <Icon
              data-role="odd-suspended"
              name="icons/odd/lock"
              color="betslip_txt_color_4"
            />
          ) : (
            <Box data-role={`odd-wrapper-${index}`} align="center">
              {isCoefUp && (
                <Icon
                  data-role="odd-up"
                  name="icons/odd/odd-up"
                  size="xs"
                  color="state_odd_up"
                  className={styles.outcomeCoefIcon}
                />
              )}
              {isCoefDown && (
                <Icon
                  data-role="odd-down"
                  name="icons/odd/odd-down"
                  size="xs"
                  color="state_odd_down"
                  className={styles.outcomeCoefIcon}
                />
              )}
              <AText
                size="l"
                breed="B"
                data-role="betslip-outcome-coef"
                className={clsx(
                  styles.outcomeCoef,
                  isCoefDown && styles.oddDown,
                  isCoefUp && styles.oddUp
                )}
              >
                {outcomeCalculation(outcomeToFixed)}
              </AText>
            </Box>
          )}
          {isShowFixButton && (
            <BetSlipButton
              data-role="fix-btn"
              disabled={isSuspended || isProcessing || showOverlay}
              isActive={fixed}
              onClick={fixHandle}
              className={styles.fixButton}
            >
              {t('betslip.list.fix')}
            </BetSlipButton>
          )}
        </Box>
      </Box>
      {showOverlay && (
        <div className={clsx(styles.overlay, !choose && styles.notChoose)} />
      )}
      {errors[outcomeId] && (
        <Messages
          data-role={`error-bet-item-${index}`}
          className={styles.error}
          outcomeId={outcomeId}
        />
      )}
    </Box>
  );
};

export default SingleBet;
