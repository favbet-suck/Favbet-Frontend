import { FC, useCallback, useState } from 'react';
import { Overlay } from '@alf/uikit';
import { useGetPaymentConfigSWRequest } from '@namespace/payments-sw';
import { userActions } from '@namespace/user/src/store';
import { useGetLimits } from '../../../../hooks/useGetLimits';
import useSetLimits from '../../../../hooks/useSetLimits';
import { ConfirmationDialog } from './ConfirmationDialogV2';
import { ResponsibleGamblingV2Form } from './ResponsibleGamblingV2Form';
import { MultiPeriodPayload } from './types';

import styles from './index.module.css';

const { SET_ACCOUNT_STATUSES } = userActions;

const ResponsibleGamblingV2: FC = () => {
  const [pendingLimits, setPendingLimits] = useState<MultiPeriodPayload | []>(
    []
  );
  const [isShowConfirmation, setIsShowConfirmation] = useState(false);

  const getConfig = useGetPaymentConfigSWRequest();

  const { updateLimits } = useSetLimits();
  const onSaveLimits = async (payload: MultiPeriodPayload) => {
    await updateLimits(payload);
  };

  const handleSubmit = (data: MultiPeriodPayload) => {
    setPendingLimits(data);
    setIsShowConfirmation(true);
  };

  const handleCancel = useCallback(() => {
    setPendingLimits([]);
    setIsShowConfirmation(false);
  }, []);

  const { fetchLimits } = useGetLimits();

  const handleAccept = useCallback(async () => {
    SET_ACCOUNT_STATUSES([
      {
        alias: 'need_setup_limits',
        value: false
      }
    ]);

    await onSaveLimits(pendingLimits);

    setIsShowConfirmation(false);
    getConfig();
    fetchLimits();
  }, [pendingLimits, fetchLimits, getConfig]);

  return (
    <>
      <ResponsibleGamblingV2Form onSubmit={handleSubmit} />
      {isShowConfirmation && (
        <Overlay
          classNames={{
            wrapperClass: styles.container,
            contentClass: styles.overlayContent
          }}
        >
          <ConfirmationDialog
            limitData={pendingLimits}
            handleAccept={handleAccept}
            handleCancel={handleCancel}
          />
        </Overlay>
      )}
    </>
  );
};

export default ResponsibleGamblingV2;
