import clsx from 'clsx';
import { AText } from '@alf/uikit';
import { DOCUMENT_STATUSES } from '@namespace/account/src/constants';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const AdditionalInfoStatuses = ({
  status,
  statuses,
  valueKeyPrefix = 'profileDocuments.status.'
}) => {
  const { t } = useI18n();
  const { isAdditionalInfoRequested, isAdditionalInformationRequired } =
    statuses;

  const isDoubleRequestedStatuses =
    isAdditionalInformationRequired && isAdditionalInfoRequested;
  const statusLower = status?.toLowerCase() ?? '';

  return (
    <>
      {!isDoubleRequestedStatuses && (
        <AText
          size="m"
          breed="B"
          className={clsx([
            styles.statusType,
            styles[
              isAdditionalInfoRequested
                ? 'verifiedWithAdditionalInfo'
                : statusLower
            ]
          ])}
        >
          {t(`${valueKeyPrefix}${statusLower}`)}
        </AText>
      )}
      {isAdditionalInfoRequested && (
        <AText
          size="m"
          breed="B"
          className={clsx([
            styles.statusType,
            styles[DOCUMENT_STATUSES.ADDITIONAL_INFORMATION.toLowerCase()]
          ])}
        >
          {t(
            `${valueKeyPrefix}${DOCUMENT_STATUSES.ADDITIONAL_INFORMATION.toLowerCase()}`
          )}
        </AText>
      )}
    </>
  );
};
