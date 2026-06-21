import { MouseEvent, useEffect } from 'react';
import clsx from 'clsx';
import { AText, Box, Overlay } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { CommonLoader, useIsNavMenuVisible } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { bsBonusesAggregatedStatusesMap } from '../../constants';
import { bonusesActions } from '../../store';
import { DoubleNormalizedBsBonusType } from '../../types';
import { AcceptBonusButton } from '../AcceptBonusButton';
import BonusContent from '../BonusContent';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { BonusProgressDetails } from '../BonusProgressDetails';
import StatusLabel from '../StatusLabel';
import { WagerProgressBar } from '../WagerProgressBar';

import styles from './index.module.css';

const { RESET_BONUS_DETAILS } = bonusesActions;

export const BsBonusDetailsCommon = ({
  bonusDetails,
  isFetchingDetails,
  onAccept,
  isRequestProcessing
}: {
  bonusDetails: DoubleNormalizedBsBonusType;
  isFetchingDetails: boolean;
  onAccept: (e: MouseEvent) => void;
  isRequestProcessing: boolean;
}) => {
  const { t, f } = useI18n();
  const navMenuVisible = useIsNavMenuVisible();
  const {
    bonusModelId,
    bonusName,
    state,
    expireTime,
    isShowButton,
    buttonType,
    isWagerEnabled,
    isShowWagerButton,
    progressBarStatus,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    bonusDetailsList
  } = bonusDetails;
  const status = bsBonusesAggregatedStatusesMap[state];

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
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      justify="between"
      gap="m"
      className={styles.root}
    >
      <Box direction="column" gap="m">
        <StatusLabel status={status} className={styles.status} textSize="s" />

        <AText
          data-role="bs-bonus-details-title"
          breed="BU"
          size="xl"
          color="po_txt_color_1"
        >
          {t(`content.bonus.template.name.bs.${bonusModelId}`, bonusName)}
        </AText>

        <BonusProgressDetails
          detailsList={bonusDetailsList}
          className={styles.bonusProgressDetails}
        />
      </Box>
      <Box direction="column" align="center" gap="m">
        {isCountdownTimerEnabled && expireTime != null && (
          <BonusCountdownTimer
            time={expireTime?.ms - f.getDateTime().toMillis()}
            title={countdownTimerTitle}
          />
        )}

        <WagerProgressBar
          bonus={bonusDetails}
          isWagerEnabled={isWagerEnabled}
          status={progressBarStatus}
        />
      </Box>
      <Box direction="column" align="start">
        <AText
          breed="BU"
          size="m"
          color="po_txt_color_1"
          className={styles.descriptionTitle}
        >
          {t('web.personaloffice.bonuses.description')}
        </AText>

        <BonusContent bonusDetails={bonusDetails} />

        {isShowButton && (
          <Box
            className={clsx(
              styles.acceptButtonContainer,
              navMenuVisible && styles.withNavMenu
            )}
          >
            <AcceptBonusButton
              fullWidth={true}
              status={status}
              onClick={onAccept}
              title={t(`web.personaloffice.bonuses.button.${buttonType}`)}
              isRequestProcessing={isRequestProcessing}
              intent={isShowWagerButton ? 'secondary' : 'primary'}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};
