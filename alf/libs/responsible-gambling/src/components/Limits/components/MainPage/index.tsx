import { FC, MouseEventHandler } from 'react';
import { Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { ResponsibleGamblingType, UserLimitPeriod } from '../../types';
import { CanceledLimit } from '../CanceledLimit';
import { LimitForm } from '../Form';
import { Header } from '../Form/Header';
import { FutureLimitForm } from '../FutureLimitForm';
import { TurnedOffInfo } from '../TurnedOffInfo';
import { useLimitManagement } from './hooks/useLimitManagement';
import {
  ICurrentLimit,
  IFutureLimit,
  IFutureLimitDefaultValues
} from './types';

import styles from './index.module.css';

interface IProps {
  type: ResponsibleGamblingType;
  isFormEnabled: boolean;
  onActivationToggle: MouseEventHandler<HTMLInputElement>;
  currentLimit: ICurrentLimit;
  onSave: (data: UserLimitPeriod) => void;
  futureLimit: IFutureLimit | null;
  futureLimitDefaultValues: IFutureLimitDefaultValues;
  currency: string;
  isSaving: boolean;
  isShowTurnedOffInfo: boolean | string;
  isLoaded: boolean;
}

export const MainPage: FC<IProps> = ({
  type,
  isFormEnabled,
  onActivationToggle,
  currentLimit,
  onSave,
  futureLimit,
  futureLimitDefaultValues,
  currency,
  isSaving,
  isShowTurnedOffInfo,
  isLoaded
}) => {
  const { t } = useI18n();

  const { isCurrentEditable, isShowFuture, onEditCancelLimit } =
    useLimitManagement({
      type,
      isSaving,
      futureLimit,
      currentLimit
    });

  return (
    <>
      {isShowTurnedOffInfo && (
        <Box bottom="m">
          <TurnedOffInfo
            startDate={futureLimit?.activeSince || currentLimit?.activeTill}
          />
        </Box>
      )}

      <InfoMessage icon="info" className={styles.info} breed="R">
        {t(`responsibleGambling.limits.${type}.infoMessage`)}
      </InfoMessage>

      <Box className={styles.container}>
        <LimitForm
          type={type}
          period={currentLimit?.period}
          amount={currentLimit?.amount}
          availableAmount={currentLimit?.availableAmount}
          periodEndDt={currentLimit?.periodEndDt}
          isEditable={isCurrentEditable}
          isDisabled={!isFormEnabled}
          onSubmit={onSave}
          currency={currency}
          className={styles.form}
          isLoaded={isLoaded}
        >
          <Header
            checked={isFormEnabled}
            text={t(`responsibleGambling.limits.${type}.currentSettings`)}
            onToggle={onActivationToggle}
          />
        </LimitForm>

        {!isShowFuture && currentLimit?.activeTill && (
          <CanceledLimit
            type={type}
            title={t(`responsibleGambling.limits.${type}.takeEffectFrom`, [
              currentLimit?.activeTill
            ])}
            onEdit={onEditCancelLimit}
            className={styles.form}
          />
        )}

        {isShowFuture && (
          <FutureLimitForm
            type={type}
            period={futureLimit?.period ?? futureLimitDefaultValues.period}
            amount={futureLimit?.amount ?? futureLimitDefaultValues.amount}
            isDisabled={!isFormEnabled}
            onSubmit={onSave}
            currency={currency}
            className={styles.form}
            isLoaded={isLoaded}
          >
            <Header
              text={t(`responsibleGambling.limits.${type}.takeEffectFrom`, [
                futureLimit?.activeSince || currentLimit?.activeTill
              ])}
            />
          </FutureLimitForm>
        )}
      </Box>
    </>
  );
};
