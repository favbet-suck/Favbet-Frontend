import { useCallback } from 'react';
import { Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  betslipActions,
  useBasketField,
  useBetslipStore
} from '../../../../store';

const { MAKE_PREORDER, SHOW_PREORDER } = betslipActions;

const PreOrderButton = ({ isPreorderOnly = false }) => {
  const {
    bets = [],
    choosenBets = [],
    isProcessing,
    isCoefChanged,
    fastBet,
    hasErrors,
    isSettingsOpen
  } = useBetslipStore([
    'bets',
    'choosenBets',
    'isProcessing',
    'isCoefChanged',
    'fastBet',
    'hasErrors',
    'isSettingsOpen'
  ]);
  const { t } = useI18n();
  const { isPreOrderEnable = true } = useOtherSettings();

  const preorder = useBasketField('preorder');
  const hasOutcomes = !!bets.length;
  const primaryDisabled = !choosenBets.length || isProcessing;

  const isPreorderValid =
    !hasErrors && !isCoefChanged && !primaryDisabled && hasOutcomes;

  const makePreorderHandler = useCallback(() => {
    SHOW_PREORDER(true);
    MAKE_PREORDER().catch(console.error);
    logAction(LOG_ACTIONS.PRE_ORDER);
  }, []);

  if (!preorder || !isPreOrderEnable || fastBet) {
    return null;
  }

  if (isPreorderOnly) {
    return (
      <Button
        onClick={makePreorderHandler}
        size="l"
        fullWidth={true}
        disabled={!isPreorderValid || isSettingsOpen}
      >
        {t('betslip.button.makePreorder')}
      </Button>
    );
  }
  return (
    <Button
      intent="secondary"
      size="l"
      actionType="color3"
      iconOnly={true}
      iconRight={<Icon name="icons/nav_menu/betslip_default" />}
      onClick={makePreorderHandler}
      disabled={!isPreorderValid || isSettingsOpen}
    />
  );
};

export default PreOrderButton;
