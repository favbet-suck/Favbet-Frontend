import { FC, MutableRefObject, useMemo, useRef } from 'react';
import { Box, FontStatusConfig, StatusIconWithText } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES } from '../../../constants';
import { CANCEL_REASONS, STATUS_LABELS } from '../../../constants/history';
import { CancelReason, Status } from '../../../types/history';
import { TransactionStatusPopover } from '../TransactionStatusPopover';

import styles from './index.module.css';

const CANCEL_REASON_TITLES = {
  [CANCEL_REASONS.ADMINISTRATION]: 'web.balance.typeReason.admin',
  [CANCEL_REASONS.BANK]: 'web.balance.typeReason.bank',
  [CANCEL_REASONS.PLAYER]: 'web.balance.typeReason.player'
} as const;

const ICON_DATA_ROLES: Record<Status, string> = {
  pending: 'row-in-progress-status-icon',
  completed: 'row-success-status-icon',
  canceled: 'row-canceled-status-icon'
};

interface StatusColumnProps {
  status: Status;
  cancelReason?: CancelReason;
  type: string;
  fontStatusConfig?: FontStatusConfig;
}

type Description = [string] | [string, string[]];
type Descriptions = Record<string, Description>;

export const StatusColumn: FC<StatusColumnProps> = ({
  status,
  cancelReason,
  type,
  fontStatusConfig
}) => {
  const wrapperRef = useRef<HTMLDivElement>(undefined);

  const { payments } = useOtherSettings();
  const { supportServicePhone, isShowReasonOfWithdrawalCanceling } =
    payments ?? {};
  const { t } = useI18n();

  const title =
    CANCEL_REASON_TITLES[cancelReason as keyof typeof CANCEL_REASON_TITLES];

  const CANCEL_REASON_DESCRIPTIONS: Descriptions = useMemo(
    () => ({
      [CANCEL_REASONS.ADMINISTRATION]: [
        'web.balance.typeReason.adminDetails',
        [
          `<a href="tel:${supportServicePhone}"><strong>${supportServicePhone}</strong></a>`
        ]
      ],
      [CANCEL_REASONS.BANK]: ['web.balance.typeReason.bankDetails']
    }),
    [supportServicePhone]
  );

  const description =
    CANCEL_REASON_DESCRIPTIONS[
      cancelReason as keyof typeof CANCEL_REASON_DESCRIPTIONS
    ];

  const isWithraw = type === PAYMENT_TYPES.WITHDRAW;
  const shouldShowTransactionStatusPopover =
    title && isShowReasonOfWithdrawalCanceling && isWithraw;

  return (
    <Box
      ref={wrapperRef as MutableRefObject<HTMLDivElement>}
      className={styles.wrapper}
    >
      <StatusIconWithText
        label={t(STATUS_LABELS[status])}
        status={status}
        fontStatusConfig={fontStatusConfig}
        iconDataRole={ICON_DATA_ROLES[status]}
        textDataRole="row-status-cell-text"
      />

      {shouldShowTransactionStatusPopover && (
        <TransactionStatusPopover
          title={title}
          description={description}
          wrapperRef={wrapperRef as MutableRefObject<HTMLDivElement>}
        />
      )}
    </Box>
  );
};
