import { useCallback, useEffect, useState } from 'react';
import { get } from 'lodash-es';
import { Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useComponentConfig } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useGetPaymentConfigSWRequest } from '@namespace/payments-sw';
import { useGetLimits, useOnSaveLimits } from '@namespace/responsible-gambling';
import { ConfirmationDialog } from '@namespace/responsible-gambling/src/components/GamingActivity/components/ConfirmationDialog';
import { MainContent } from '@namespace/responsible-gambling/src/components/GamingActivity/components/MainContent';
import {
  ExpiredInfoProps,
  SaveLimitsArgs
} from '@namespace/responsible-gambling/src/components/GamingActivity/types';
import { useUserStore } from '@namespace/user/src/store';
import { GAMBLING_BLOCKS_TYPES } from '../../libs/responsible-gambling';
import GamblingBlock from '../../libs/responsible-gambling/components/ResponsibleGambling/components/GamblingBlock';

import styles from './index.module.css';

const expiredInfoProps: ExpiredInfoProps = {
  size: 'l',
  color: 'txt_color_5',
  align: 'center',
  breed: 'B'
};

const GamingActivity = () => {
  const config = useComponentConfig();
  const { showCustomFormInfo } = config;
  const { onSaveLimits } = useOnSaveLimits();
  const [pendingLimits, setPendingLimits] = useState({});
  const [isShowConfirmation, setIsShowConfirmation] = useState(false);
  const getConfig = useGetPaymentConfigSWRequest();
  const { t } = useI18n();
  const { successNotification, errorNotification } = useNotifications();

  const {
    defaultCurrency: currency,
    mgaCurrency,
    limits
  } = useUserStore(['defaultCurrency', 'mgaCurrency', 'limits']);
  const changeAllowedFrom = get(
    limits,
    'gameActivity[0].changeAllowedFrom',
    null
  );

  const handleAccept = useCallback(async () => {
    await onSaveLimits(pendingLimits)
      .then(() =>
        // This is necessary because notifications do not have a queue
        setTimeout(
          () =>
            successNotification(t('responsibleGambling.limits.saveSuccess')),
          1000
        )
      )
      .catch(() =>
        // This is necessary because notifications do not have a queue
        setTimeout(
          () => errorNotification(t('responsibleGambling.limits.saveError')),
          1000
        )
      );

    setIsShowConfirmation(false);
    getConfig();
  }, [onSaveLimits, pendingLimits, getConfig]);

  const handleCancel = useCallback(() => {
    setPendingLimits({});
    setIsShowConfirmation(false);
  }, []);

  const handleSubmit = (data: SaveLimitsArgs) => {
    setPendingLimits(data);
    setIsShowConfirmation(true);
  };

  const { fetchLimits } = useGetLimits();
  useEffect(() => {
    if (!isShowConfirmation) {
      fetchLimits();
    }
  }, [fetchLimits, isShowConfirmation]);

  useEffect(() => {
    scrollTo();
  }, [isShowConfirmation]);

  return (
    <PersonalOfficeWrapper>
      {!isShowConfirmation && (
        <MainContent
          isShowTooltipText={true}
          showCustomFormInfo={showCustomFormInfo}
          onSubmit={handleSubmit}
          changeAllowedFrom={changeAllowedFrom}
          currencyClassName={styles.currencyClassName}
          mainContentClassName={styles.mainContentClassName}
          inputSize="m"
          expiredInfoProps={expiredInfoProps}
        />
      )}
      {isShowConfirmation && (
        <ConfirmationDialog
          handleAccept={handleAccept}
          handleCancel={handleCancel}
          limitData={pendingLimits}
          currency={mgaCurrency || currency}
        />
      )}
      {!isShowConfirmation && (
        <Box top="m" className={styles.gamblingBlockWrapper}>
          <GamblingBlock
            type={GAMBLING_BLOCKS_TYPES.OTHER_LIMITS}
            className={styles.gamblingBlock}
          />
        </Box>
      )}
    </PersonalOfficeWrapper>
  );
};

export default GamingActivity;
