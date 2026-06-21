import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { removeSessionStorageItem } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  betslipActions,
  useBasketField,
  useBetslipStore
} from '../../../../../../store';
import SingleBet from './components/SingleBet';

import styles from './index.module.css';

const { CLEAN_STORE, CLEAN_INACTIVE_BETS, SHOW_PREORDER } = betslipActions;

const BetsList = ({
  isConvertOutcomeName,
  isShowEventGroup,
  isShowCategoryName,
  isShowTournamentName,
  isShowDeleteInactiveButton,
  setStoreSum
}) => {
  const {
    bets = [],
    isComplexSystem,
    isProcessing,
    isChanceBet
  } = useBetslipStore([
    'bets',
    'isComplexSystem',
    'isProcessing',
    'isChanceBet'
  ]);
  const isInactiveBetsExist = useBasketField('delete_inactive');
  const { t } = useI18n();
  const { cyberSport } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();

  const cleanBasketHandler = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_OUTCOME_DELETE,
      attributes: {
        entry_point: 'betslip'
      },
      isMatchPath: true,
      additionalRoutes: { cybersport: cyberSport }
    });
    logAction(LOG_ACTIONS.OUTCOME_DELETE, {
      outcomeId: ''
    });
    removeSessionStorageItem('ShareBetOutcomesCount');
    SHOW_PREORDER(false);
    CLEAN_STORE()
      .then(() => setStoreSum(0))
      .catch(console.error);
  }, [setStoreSum]);

  const cleanInactiveBetsHandler = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_OUTCOME_DELETE_INACTIVE,
      attributes: {
        entry_point: 'betslip'
      },
      isMatchPath: true,
      additionalRoutes: { cybersport: cyberSport }
    });

    CLEAN_INACTIVE_BETS();
  }, []);

  const deleteAllButtonConfig = isShowDeleteInactiveButton
    ? { intent: 'secondary' }
    : {
        iconLeft: <Icon size="m" name="icons/general/action/delete" />,
        intent: 'quaternary'
      };

  return (
    bets.length > 0 && (
      <Box direction="column" align="center" className={styles.wrapper}>
        <ul className={styles.list}>
          {bets.map((outcome, index) => (
            <li key={outcome.outcome_id} className={styles.item}>
              <SingleBet
                index={index}
                betsLength={bets.length}
                outcome={outcome}
                isConvertOutcomeName={isConvertOutcomeName}
                isShowEventGroup={isShowEventGroup}
                isShowCategoryName={isShowCategoryName}
                isShowTournamentName={isShowTournamentName}
                isShowActiveCheckbox={
                  bets.length > 1 || (bets.length === 1 && !outcome.choose)
                }
                isShowFixButton={isComplexSystem}
              />
            </li>
          ))}
        </ul>
        {isChanceBet && (
          <Box
            padding="s"
            justify="start"
            align="center"
            className={styles.chanceBetWrap}
          >
            <Icon
              size="s"
              name="icons/sport/id-81"
              className={styles.chanceBetIcon}
            />
            <AText breed="B" size="l" className={styles.chanceBetText}>
              {t('betslip.list.chanceBet')}
            </AText>
          </Box>
        )}
        {bets.length > 1 && (
          <Box gap="xs" className={styles.deleteButtonsWrapper}>
            {isShowDeleteInactiveButton && (
              <Button
                intent="secondary"
                actionType="color3"
                disabled={!isInactiveBetsExist}
                onClick={cleanInactiveBetsHandler}
                data-role="betslip-list-clear-inactive"
                className={styles.deleteButton}
              >
                {t('betslip.list.clearInactive')}
              </Button>
            )}
            <Button
              {...deleteAllButtonConfig}
              actionType="color3"
              disabled={isProcessing}
              onClick={cleanBasketHandler}
              data-role="betslip-list-clear-all"
              className={styles.deleteButton}
            >
              {t('betslip.list.clearAll')}
            </Button>
          </Box>
        )}
      </Box>
    )
  );
};

export default BetsList;
