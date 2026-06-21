import { useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { BET_SLIP_STATUS_MAP } from '../../constants';
import { betslipActions, useBetslipStore } from '../../store';
import { useBetslipSubscriber } from '../useBetSlipSubscriber';

const { SET_BETSLIP_STATUS } = betslipActions;

export const useLoadBetSlip = () => {
  const { errors, preorder } = useBetslipStore(['errors', 'preorder']);

  useBetslipSubscriber();

  useEffect(() => {
    if (!isEmpty(errors) || preorder) {
      SET_BETSLIP_STATUS({ status: BET_SLIP_STATUS_MAP.ACTIVE });
    }
  }, [errors, preorder]);
};
