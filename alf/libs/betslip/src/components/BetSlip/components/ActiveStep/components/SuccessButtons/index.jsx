import { useCallback } from 'react';
import { Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useEnter } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { POST_MESSAGE_TYPES, usePostMessage } from '@namespace/widget';
import { betslipActions, useBetslipStore } from '../../../../../../store';
import { betslipLsStoreActions } from '../../../../../../storeLs';
import { ContinueButton } from './components/ContinueButton';

import styles from './index.module.css';

const { CLOSE_BETSLIP } = POST_MESSAGE_TYPES;
const { SET_BET_IS_REPEATED } = betslipLsStoreActions;
const { CLEAN_STORE, TAKE_STAKE_INFO } = betslipActions;

const SuccessButtons = ({
  setStoreSum,
  isNullifyStoreAmount,
  isShowRetainButton = true,
  isShowClearTimeout = false
}) => {
  const { t } = useI18n();
  const { isSettingsOpen, isShowRepeatBet } = useBetslipStore([
    'isSettingsOpen',
    'isShowRepeatBet'
  ]);
  const { postMessage } = usePostMessage();
  const userId = useUserStore('id');

  const continueButtonHandler = useCallback(() => {
    postMessage(CLOSE_BETSLIP, '');
    (async () => {
      try {
        await TAKE_STAKE_INFO();
        await setStoreSum(0);
        await CLEAN_STORE();
      } catch (e) {
        console.error(e);
      }
    })();
  }, [postMessage, setStoreSum]);

  const retainButtonHandler = useCallback(() => {
    (async () => {
      try {
        logAction(LOG_ACTIONS.REPEAT_BET, {
          message: 'Repeat a bet click',
          user_id: userId
        });
        if (isNullifyStoreAmount) {
          await setStoreSum(0);
        }
        await TAKE_STAKE_INFO();
        SET_BET_IS_REPEATED(true);
      } catch (e) {
        console.error(e);
      }
    })();
  }, [isNullifyStoreAmount, setStoreSum, userId]);

  const enterButtonHandler = useCallback(() => {
    continueButtonHandler();
  }, [continueButtonHandler]);

  useEnter(enterButtonHandler);

  return (
    <Box className={styles.buttons}>
      <Box
        flex="1"
        className={`${isShowRetainButton ? styles.firstButtonContainer : ''}`}
      >
        <ContinueButton
          isShowClearTimeout={isShowClearTimeout}
          isSettingsOpen={isSettingsOpen}
          continueButtonHandler={continueButtonHandler}
        />
      </Box>
      {isShowRetainButton && (
        <Box flex="1" className={styles.secondButtonContainer}>
          <Button
            intent="secondary"
            size="l"
            fullWidth={true}
            disabled={isSettingsOpen || !isShowRepeatBet}
            onClick={retainButtonHandler}
            data-role="repeat-a-bet-btn"
          >
            {t('web.betslip.repeatbet.btn')}
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default SuccessButtons;
