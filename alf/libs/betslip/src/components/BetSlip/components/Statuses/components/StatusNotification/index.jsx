import { useI18n } from '@namespace/i18n';
import { useGetCurrentBalance } from '@namespace/user';
import {
  useDocumentsStatus,
  useUserInfoLoaded,
  useUserStore
} from '@namespace/user/src/store';
import { IS_WIDGET } from '@namespace/widget';
import Status from '../../../Status';

import styles from '../../index.module.css';

export const StatusNotification = ({
  isLoggedIn,
  isBlockedUnverified,
  isBlockedShortRegister,
  bet
}) => {
  const { t } = useI18n();
  const { verified } = useDocumentsStatus();
  const { userInfoLoaded } = useUserInfoLoaded();
  const isDefaultRegisteredUser = useUserStore('isDefaultRegisteredUser');
  const deposit = useGetCurrentBalance();

  const getNotificationMessage = () => {
    if (!isLoggedIn || IS_WIDGET || !userInfoLoaded || deposit == null) {
      return null;
    }

    const isZeroDeposit = !Number(deposit);
    if (isZeroDeposit) {
      if (Number(bet) === 0) {
        return t('web.betslip.message.deposit');
      }

      return null;
    }

    if (isDefaultRegisteredUser && isBlockedShortRegister) {
      return t('web.betslip.message.addpersonaldata');
    }

    if (!verified && isBlockedUnverified) {
      return t('web.betslip.message.adddocuments');
    }

    return null;
  };

  const message = getNotificationMessage();

  if (!message) {
    return null;
  }

  return (
    <div className={styles.statusItem}>
      <Status type="info" messages={[message]} />
    </div>
  );
};
