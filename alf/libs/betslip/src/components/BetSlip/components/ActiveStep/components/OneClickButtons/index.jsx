import { useCallback } from 'react';
import { Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  betslipActions,
  useBasketField,
  useBetslipStore
} from '../../../../../../store';

const {
  ONE_CLICK_BET_PUSH_STAKE,
  TAKE_STAKE_INFO,
  SET_STORE_ACCEPT,
  SET_STORE_AMOUNT
} = betslipActions;

const OneClickButtons = ({ isShowAcceptButton }) => {
  const { t } = useI18n();
  const { basketErrorCodes } = useBetslipStore('basketErrors');
  const bet = useBasketField('bet');

  const onContinue = useCallback(async () => {
    const memoryBet = bet;

    await TAKE_STAKE_INFO();
    await SET_STORE_AMOUNT(memoryBet);
  }, [bet]);

  if (isShowAcceptButton) {
    return (
      <Button fullWidth={true} size="l" onClick={SET_STORE_ACCEPT}>
        {t('betslip.oneClickBet.button.accept')}
      </Button>
    );
  }

  return !basketErrorCodes?.length ? (
    <Button size="l" fullWidth={true} onClick={onContinue}>
      {t('betslip.oneClickBet.button.continue')}
    </Button>
  ) : (
    <Button size="l" fullWidth={true} onClick={ONE_CLICK_BET_PUSH_STAKE}>
      {t('betslip.oneClickBet.button.tryAgain')}
    </Button>
  );
};

export default OneClickButtons;
