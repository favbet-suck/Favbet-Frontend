import { FC, useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  DEPOSIT_STATUSES,
  LOG_ACTIONS,
  useLogAmplitude
} from '@namespace/analytics';
import { useConfig } from '@namespace/cms';
import {
  getSessionStorageValue,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { Icon } from '@namespace/icons2';
import { HTMLSnippet } from '@namespace/snippets';
import { useGoPrevPageBeforeDep } from '../../hooks';
import { useLogDepositAnalytics } from '../../hooks/useLogDepositAnalytics';
import { DepositData } from '../../types/common';

import styles from './index.module.css';

type SuccessfulDepositProps = {
  id: string;
};

export const SuccessfulDeposit: FC<SuccessfulDepositProps> = ({ id }) => {
  const { config } = useConfig(id);
  const { snippetId } = config;
  const logAmplitude = useLogAmplitude();
  const logDepositAnalytics = useLogDepositAnalytics();

  useEffect(() => {
    const depositData = getSessionStorageValue<DepositData>(
      SESSION_STORAGE_KEYS.DEPOSIT_DATA
    );

    if (!isEmpty(depositData)) {
      const { userId, serviceId, amount } = depositData;

      logDepositAnalytics({
        depositStatus: DEPOSIT_STATUSES.COMPLETED,
        logDepositData: depositData
      });

      logAmplitude({
        actionName: LOG_ACTIONS.DEPOSIT_SUCCESS_PAGE_OPEN,
        attributes: {
          service_id: serviceId,
          user_id: userId,
          amount
        }
      });
      removeSessionStorageItem(SESSION_STORAGE_KEYS.DEPOSIT_DATA);
    }
  }, []);

  const onClose = useGoPrevPageBeforeDep();

  return (
    <Box direction="column">
      {snippetId && <HTMLSnippet snippetId={snippetId} />}
      <Box data-role="close-icon" onClick={onClose} className={styles.close}>
        <Icon size="m" color="bg_color_4" name="icons/general/action/close" />
      </Box>
    </Box>
  );
};
