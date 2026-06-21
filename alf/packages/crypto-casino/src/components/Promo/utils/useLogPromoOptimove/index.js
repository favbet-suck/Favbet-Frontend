import { OPTIMOVE_EVENTS, useLogOptimove } from '@namespace/analytics';
import { useUserStore } from '@namespace/user/src/store';

const promoIdByEvent = {
  [OPTIMOVE_EVENTS.TOURNAMENT_TAKE_PART]: 'tournament_id',
  [OPTIMOVE_EVENTS.PROMOTION_CHECK]: 'promotion_id'
};

export const useLogPromoOptimove = ({ eventName, promoId }) => {
  const userId = useUserStore('id');

  const logOptimove = useLogOptimove();

  return () => {
    if (userId) {
      logOptimove(eventName, {
        [promoIdByEvent[eventName]]: promoId
      });
    }
  };
};
