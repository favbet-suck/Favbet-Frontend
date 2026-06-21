import { ReactElement } from 'react';
import { AText, Box, ProgressBar } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Timer } from './components/Timer';

import styles from './index.module.css';

type LimitType = {
  amount: string | number;
  availableAmount: string | number;
  periodEndDt: string | number;
};

type RemainingLimitProps = {
  limit: LimitType;
  units?: string;
  unitType?: string;
};

export const RemainingLimit = ({
  limit,
  units,
  unitType
}: RemainingLimitProps): ReactElement => {
  const { t } = useI18n();
  const amountLimit = Math.floor(Number(limit.amount)) || 0;
  const availableAmountLimit = Math.floor(Number(limit.availableAmount)) || 0;
  const clampAvailableToVisible = (
    available: number,
    total: number
  ): number => {
    if (available <= 0) {
      return 0;
    }
    return Math.min(available, total);
  };
  const visibleAmountLimit = clampAvailableToVisible(
    availableAmountLimit,
    amountLimit
  );
  const spentAmount = amountLimit - visibleAmountLimit;
  const getStringDateAndTime = (currentTime: number) => {
    const days = Math.floor(currentTime / (60 * 60 * 24));
    const hours = Math.floor((currentTime % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((currentTime % (60 * 60)) / 60);
    let result = '';

    if (days > 0) {
      result += `${days}d `;
    }

    result += `${hours}h ${minutes}m`;

    return result;
  };

  const remainingValue =
    unitType === 'time'
      ? `${getStringDateAndTime(visibleAmountLimit)}/${getStringDateAndTime(amountLimit)}`
      : `${visibleAmountLimit} / ${amountLimit} ${units}`;

  return (
    <>
      <Box direction="column">
        <Box className={styles.remainingLimitContainer}>
          <AText size="s" color="txt_color_7">
            {`${t('web.responsiblegambling.remaining')}`}
            <AText size="s" breed="B" color="txt_color_1">
              {remainingValue}
            </AText>
          </AText>
          {Math.floor(visibleAmountLimit) === 0 && limit.periodEndDt && (
            <AText size="s">
              {`${t('web.responsiblegambling.renew')}`}
              <Timer periodEndDt={limit.periodEndDt} />
            </AText>
          )}
        </Box>
        <ProgressBar
          currentValue={spentAmount}
          totalValue={amountLimit}
          progressColor="accent_color_3"
        />
      </Box>
    </>
  );
};
