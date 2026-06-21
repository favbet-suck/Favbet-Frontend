import { FC, useCallback, useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import {
  getSessionStorageValue,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { Icon } from '@namespace/icons2';
import { useHistory, useSearchParams } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import { UnsuccessfulDepositCode } from './components/UnsuccessfulDepositCode';

import styles from './index.module.css';

type UnsuccessfulDepositProps = {
  id: string;
};

export const UnsuccessfulDeposit: FC<UnsuccessfulDepositProps> = ({ id }) => {
  const { home } = useGeneralRoutes();
  const { push } = useHistory();
  const { config } = useConfig(id);
  const {
    snippetId,
    snippetIdHelp,
    isNeedSupport = false,
    isNewUnsuccessfulDepositPage = false
  } = config;
  const { code = '' } = useSearchParams();
  const logAmplitude = useLogAmplitude();

  useEffect(() => {
    const depositData = getSessionStorageValue<{
      userId: string;
      serviceId: string;
    }>(SESSION_STORAGE_KEYS.DEPOSIT_DATA);

    if (!isEmpty(depositData)) {
      const { userId, serviceId } = depositData;

      logAmplitude({
        actionName: LOG_ACTIONS.DEPOSIT_PAYMENT_FAILED_PAGE_OPEN,
        attributes: {
          service_id: serviceId,
          user_id: userId
        }
      });
      removeSessionStorageItem(SESSION_STORAGE_KEYS.DEPOSIT_DATA);
    }
  }, []);

  const onClose = useCallback(() => {
    push(home);
  }, [home, push]);

  if (isNewUnsuccessfulDepositPage) {
    return (
      <UnsuccessfulDepositCode
        code={code}
        isNeedSupport={isNeedSupport}
        snippetIdHelp={snippetIdHelp}
      />
    );
  }

  return (
    <Box direction="column">
      {snippetId && <HTMLSnippet snippetId={snippetId} />}
      <Box onClick={onClose} className={styles.close}>
        <Icon size="m" color="bg_color_4" name="icons/general/action/close" />
      </Box>
    </Box>
  );
};
