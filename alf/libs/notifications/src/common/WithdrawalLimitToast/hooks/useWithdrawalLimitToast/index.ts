import { useCallback } from 'react';
// eslint-disable-next-line @alf/loop-deps
import { useStatuses } from '@namespace/account/src/hooks/useStatuses';
import { useGeneralRoutes } from '@namespace/cms';
import { useNavigate } from '@namespace/router';
import { NOTIFICATION_TYPES } from '../../../../constants';
import { notificationsActions } from '../../../../store';

const { removeNotification } = notificationsActions;

export const useWithdrawalLimitToast = () => {
  const { isPassportInVerification } = useStatuses();
  const { profilePage } = useGeneralRoutes();
  const navigate = useNavigate();

  const onClose = useCallback(() => {
    removeNotification(NOTIFICATION_TYPES.WITHDRAWAL_LIMIT);
  }, []);

  const onClick = useCallback(() => {
    navigate(profilePage);
    onClose();
  }, [navigate, onClose, profilePage]);

  return {
    onClose,
    onClick,
    isPassportInVerification
  };
};
