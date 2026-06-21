import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const AccountStatusBar = ({
  status,
  labelProps = {},
  statusBarClassName = '',
  statuses,
  statusComponent: CustomStatuses,
  labelKey = 'personalOffice.documents.documentsStatus',
  valueKeyPrefix = 'profileDocuments.status.'
}) => {
  const { t } = useI18n();
  const { repeatedVerificationRequired, isPassportVerifiedByRisk } = statuses;

  const hasRepeatedVerificationMessage =
    repeatedVerificationRequired && isPassportVerifiedByRisk;

  return (
    <Box
      data-role="account-status-bar"
      className={`${styles.statusBar} ${statusBarClassName}`}
      align="center"
    >
      <AText
        data-role="account-status-bar-label"
        size="m"
        color="po_txt_color_3"
        {...labelProps}
      >
        {`${t(labelKey)}:`}
      </AText>

      {CustomStatuses ? (
        <CustomStatuses
          status={status}
          statuses={statuses}
          valueKeyPrefix={valueKeyPrefix}
        />
      ) : (
        <AText
          data-role="account-status-bar-value"
          size="m"
          breed="B"
          className={clsx([
            styles.statusType,
            styles[status.toLowerCase()],
            repeatedVerificationRequired && styles.repeatedVerificationRequired
          ])}
        >
          {t(`${valueKeyPrefix}${status.toLowerCase()}`)}
        </AText>
      )}

      {hasRepeatedVerificationMessage && (
        <Box className={styles.repeatedVerificationWrapper}>
          <Icon
            className={styles.repeatedVerificationIcon}
            name="icons/general/state/in-process"
            color="input_error_txt"
          />
          <AText className={styles.infoText} size="m" color="input_error_txt">
            {t('web.personaloffice.documents.status.repeated')}
          </AText>
        </Box>
      )}
    </Box>
  );
};

export default AccountStatusBar;
