import { MouseEvent, useEffect } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Overlay } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { CommonLoader, useIsNavMenuVisible } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { bonusesActions } from '../../store';
import {
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType,
  NormalizedCrmRiskFreeBonusType
} from '../../types';
import { AcceptBonusButton } from '../AcceptBonusButton';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { BonusProgressDetails } from '../BonusProgressDetails';
import StatusLabel from '../StatusLabel';
import { WagerProgressBar } from '../WagerProgressBar';

import styles from './index.module.css';

const { RESET_BONUS_DETAILS } = bonusesActions;

export const CrmBonusDetails = ({
  bonus,
  status,
  onAccept,
  isActivation,
  isRequestProcessing,
  isFetchingDetails
}: {
  bonus:
    | NormalizedCrmFundsBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmRiskFreeBonusType;
  status: string;
  onAccept: (e: MouseEvent) => Promise<void>;
  isActivation?: boolean;
  isRequestProcessing: boolean;
  isFetchingDetails?: boolean;
}) => {
  const { t, f } = useI18n();
  const {
    bonusDescription,
    bonusModelId,
    bonusDetailsList,
    isShowButton,
    isCountdownTimerEnabled,
    expireTime,
    buttonType,
    bonusName,
    isShowWagerButton,
    typeCheckingBonusType,
    countdownTimerTitle
  } = bonus;
  const { progressBarStatus, isWagerEnabled } =
    typeCheckingBonusType !== 'crm_risk_free' ? bonus : {};

  const navMenuVisible = useIsNavMenuVisible();

  useEffect(() => {
    return () => {
      RESET_BONUS_DETAILS();
    };
  }, []);

  if (isFetchingDetails) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }

  return (
    <Box component={PersonalOfficeWrapper} direction="column" justify="between">
      <Box direction="column" className={styles.mainContent}>
        <div className={styles.statusLabel}>
          <StatusLabel
            status={status}
            className={styles.statusLabelItem}
            textSize="s"
          />
        </div>
        <AText
          data-role="crm-bonus-details-title"
          breed="BU"
          size="xl"
          color="po_txt_color_1"
          className={styles.title}
        >
          {t(`content.bonus.template.name.${bonusModelId}`, bonusName)}
        </AText>
        <BonusProgressDetails
          detailsList={bonusDetailsList}
          className={styles.bonusDetails}
        />
        {isCountdownTimerEnabled && expireTime?.ms && (
          <BonusCountdownTimer
            time={expireTime.ms - f.getDateTime().toMillis()}
            title={countdownTimerTitle}
            className={styles.countdownTimer}
          />
        )}
        <WagerProgressBar
          bonus={
            bonus as
              | NormalizedCrmFreeSpinBonusType
              | NormalizedCrmFundsBonusType
          }
          status={progressBarStatus}
          isWagerEnabled={isWagerEnabled}
        />
        {!isEmpty(bonusDescription) && !isFetchingDetails && (
          <>
            <AText
              breed="BU"
              size="m"
              color="po_txt_color_1"
              className={styles.descriptionTitle}
            >
              {t('web.personaloffice.bonuses.description')}
            </AText>
            {bonusDescription && (
              <div
                data-role="crm-bonus-details-description"
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: bonusDescription }}
              />
            )}
          </>
        )}
      </Box>
      {isShowButton && (
        <Box
          className={clsx(
            styles.acceptButtonContainer,
            navMenuVisible && styles.withNavMenu
          )}
        >
          <AcceptBonusButton
            fullWidth={true}
            className={styles.acceptButton}
            status={status}
            onClick={onAccept}
            title={t(`web.personaloffice.bonuses.button.${buttonType}`)}
            isActivation={isActivation}
            isRequestProcessing={isRequestProcessing}
            intent={isShowWagerButton ? 'secondary' : 'primary'}
          />
        </Box>
      )}
    </Box>
  );
};
