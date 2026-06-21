import { useEffect } from 'react';
import { POST_MESSAGE_TYPES, usePostMessage } from '@namespace/widget';
import { useNonBonusBetsCount } from '../../store';

const {
  WIDGET_BETS_COUNT_CHANGED,
  ENABLE_BETSLIP_VISIBLE,
  DISABLE_BETSLIP_VISIBLE
} = POST_MESSAGE_TYPES;

const useSendToWidgetBetslipData = () => {
  const { postMessage } = usePostMessage();
  const betsCounter = useNonBonusBetsCount();

  useEffect(() => {
    postMessage(WIDGET_BETS_COUNT_CHANGED, betsCounter);
  }, [betsCounter]);

  useEffect(() => {
    postMessage(ENABLE_BETSLIP_VISIBLE, '');

    return () => {
      postMessage(DISABLE_BETSLIP_VISIBLE, '');
    };
  }, []);
};

export default useSendToWidgetBetslipData;
