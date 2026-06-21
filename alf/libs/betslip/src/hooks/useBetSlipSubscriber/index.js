import { useEffect } from 'react';
import { range } from 'ramda';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import {
  useBettingCurrency,
  useIsLoggedIn,
  useWalletCurrency
} from '@namespace/user/src/store';
import { BETSLIP_INITIAL_SERVICE_ID } from '../../constants';
import { betslipActions } from '../../store';
import { getBetslipKey } from '../../utils/localStorage';

const { SET_BETSLIP_DATA } = betslipActions;

export const useBetslipSubscriber = () => {
  const { language: currentLanguage, timezone } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const bettingCurrency = useBettingCurrency();
  const walletCurrency = useWalletCurrency();

  useEffect(() => {
    socketSubscribe({
      name: 'betslip',
      // up to 7 theoretical multi-betslips; 5 used as default
      types: range(0, 7).map((idx) => (idx ? `betslip_${idx}` : 'betslip')),
      callback: ({ data }) => {
        const key = getBetslipKey();
        // maps `betslip_X` back to `betslip`
        const { [key]: betslip, ...fields } = data;

        logAction(LOG_ACTIONS.PROTECTION_BET_RECEIVE_VALIDATED_BET, {
          message: 'Received betslip data after updates',
          action: betslip.action,
          bet: betslip.bet,
          betSumIn: betslip.bet_sum_in
        });

        SET_BETSLIP_DATA({
          data: { betslip, ...fields }
        });
      },
      message: {
        cmd: 'do_proto_v1',
        data: {
          query: {
            [getBetslipKey()]: {
              variables: {
                service_id: BETSLIP_INITIAL_SERVICE_ID
              }
            }
          }
        }
      }
    });

    return () => socketUnsubscribe('betslip');
  }, [currentLanguage, timezone, isLoggedIn, walletCurrency, bettingCurrency]);
};
