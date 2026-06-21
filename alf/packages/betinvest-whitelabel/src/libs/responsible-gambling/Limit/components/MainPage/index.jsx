import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  FutureLimitForm,
  LimitForm,
  useLimitManagement
} from '@namespace/responsible-gambling';
import { ProfileInfoMessage } from '../../../../../components/ProfileInfoMessage';
import { CanceledLimit } from '../CancelledLimit';
import { ToggleHeader } from '../ToggleHeader';

import styles from './index.module.css';

export const MainPage = ({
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

  const amountInputProps = {
    placeholder: 'responsibleGambling.limits.form.limitSum.placeholder',
    classNames: { currencyClassName: styles.currency }
  };

  return (
    <>
      {isShowTurnedOffInfo && (
        <ProfileInfoMessage
          type="warning"
          classNames={{ wrapperClassName: styles.info }}
          label={t('responsibleGambling.limits.popup.confirmation.off', [
            futureLimit?.activeSince || currentLimit?.activeTill
          ])}
        />
      )}

      <ProfileInfoMessage
        type="info"
        classNames={{ wrapperClassName: styles.info }}
        label={t(`responsibleGambling.limits.${type}.infoMessage`)}
      />

      <Box className={styles.container}>
        <LimitForm
          type={type}
          period={currentLimit?.period}
          amount={currentLimit?.amount}
          isEditable={isCurrentEditable}
          isDisabled={!isFormEnabled}
          onSubmit={onSave}
          currency={currency}
          className={styles.form}
          formClassName={clsx({ [styles.disabled]: !isFormEnabled })}
          isLoaded={isLoaded}
          amountInputProps={amountInputProps}
        >
          <ToggleHeader
            type={type}
            checked={isFormEnabled}
            onToggle={onActivationToggle}
          />
        </LimitForm>

        {!isShowFuture && currentLimit?.activeTill && (
          <CanceledLimit
            type={type}
            className={styles.form}
            activeTill={currentLimit.activeTill}
            onEdit={onEditCancelLimit}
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
            amountInputProps={amountInputProps}
          >
            <AText breed="B" className={styles.title}>
              {t(`responsibleGambling.limits.${type}.takeEffectFrom`, [
                futureLimit?.activeSince || currentLimit?.activeTill
              ])}
            </AText>
          </FutureLimitForm>
        )}
      </Box>
    </>
  );
};
