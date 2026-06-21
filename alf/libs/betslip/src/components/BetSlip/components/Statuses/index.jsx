import { get } from 'lodash-es';
import { useSiteSettings } from '@namespace/cms';
import {
  BETSLIP_DUPLICATE_OUTCOME_ERROR,
  BETSLIP_INFO_ERRORS
} from '../../../../constants';
import Status from '../Status';
import { StatusNotification } from './components/StatusNotification';

import styles from './index.module.css';

const getStatusType = (errorKey) => {
  if (BETSLIP_INFO_ERRORS.includes(errorKey)) {
    return 'info';
  }
  return 'error';
};

const getStatusKind = (errorCode) =>
  errorCode === BETSLIP_DUPLICATE_OUTCOME_ERROR ? 'warn' : null;

export const Statuses = ({
  errors = [],
  isDone,
  isLoggedIn,
  wrapperClassName = '',
  acceptedBetSum = '',
  possibleBetSum = '',
  betSum = '',
  isBlockedUnverified = false,
  isBlockedShortRegister = true,
  bet
}) => {
  const siteSettings = useSiteSettings();
  const betSlipConfig = get(siteSettings, 'sports', {});
  const { betslip = {} } = betSlipConfig;
  const { showBetslipErrors = true } = betslip;

  if (isDone) {
    return (
      <div className={`${styles.statusItem} ${wrapperClassName}`}>
        <Status type="success" acceptedBetSum={acceptedBetSum} />
      </div>
    );
  }

  const notification = (
    <StatusNotification
      isLoggedIn={isLoggedIn}
      isBlockedUnverified={isBlockedUnverified}
      isBlockedShortRegister={isBlockedShortRegister}
      bet={bet}
    />
  );

  return errors.length > 0 && showBetslipErrors ? (
    <div className={styles.general}>
      {errors.map((error) => (
        <div key={error.c} className={styles.statusItem}>
          <Status
            type={getStatusType(error.c)}
            kind={getStatusKind(error.c)}
            messages={[error.m]}
            code={error.c}
            acceptedBetSum={acceptedBetSum}
            possibleBetSum={possibleBetSum}
            betSum={betSum}
          />
        </div>
      ))}
      {notification}
    </div>
  ) : (
    notification
  );
};
