import { FC, MouseEvent } from 'react';
import clsx from 'clsx';
import { AText, Box, Overlay } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import {
  BonusContent,
  bsBonusesAggregatedStatusesMap,
  DoubleNormalizedBsBonusType
} from '@namespace/bonuses';
import { CommonLoader, useIsNavMenuVisible } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { CARD_COLOR_TO_ACTION_BTN_PROPS } from '../../constants';
import { ActionButton } from '../ActionButton';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { BonusProgressDetails } from '../BonusProgressDetails';
import StatusLabel from '../StatusLabel';
import { WagerProgressBar } from '../WagerProgressBar';

import styles from './index.module.css';

type BsBonusDetailsType = {
  bonusDetails: DoubleNormalizedBsBonusType;
  isFetchingDetails: boolean;
  onAccept: (e: MouseEvent) => void;
  isRequestProcessing: boolean;
  cardColor: string;
};

export const BsBonusDetailsCommon: FC<BsBonusDetailsType> = ({
  bonusDetails,
  isFetchingDetails,
  onAccept,
  isRequestProcessing,
  cardColor
}) => {
  const { t, f } = useI18n();
  const navMenuVisible = useIsNavMenuVisible();

  const {
    state,
    expireTime,
    isShowButton,
    buttonType,
    isWagerEnabled,
    progressBarStatus,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    bonusDetailsList
  } = bonusDetails;

  const status = bsBonusesAggregatedStatusesMap[state];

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
        <Box>
          <StatusLabel status={status} allRounded={true} />
        </Box>

        <BonusProgressDetails
          detailsList={bonusDetailsList}
          className={styles.bonusProgressDetails}
        />
      </Box>
      <Box direction="column" align="center" gap="m">
        {isCountdownTimerEnabled && expireTime != null && expireTime.ms && (
          <BonusCountdownTimer
            time={expireTime.ms - f.getDateTime().toMillis()}
            title={countdownTimerTitle}
            titlePosition="top"
          />
        )}

        <WagerProgressBar
          bonus={bonusDetails}
          isWagerEnabled={isWagerEnabled}
          status={progressBarStatus}
          classNames={{
            wageringProgressBar: styles.wageringProgressBar
          }}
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
            <ActionButton
              fullWidth={true}
              status={status}
              onClick={onAccept}
              title={t(`web.personaloffice.bonuses.button.${buttonType}`)}
              isRequestProcessing={isRequestProcessing}
              {...CARD_COLOR_TO_ACTION_BTN_PROPS[cardColor]}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};
