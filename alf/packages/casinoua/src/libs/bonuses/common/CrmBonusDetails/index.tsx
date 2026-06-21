import { FC, MouseEvent } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Overlay } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import {
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType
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
  bonus: NormalizedCrmFundsBonusType | NormalizedCrmFreeSpinBonusType;
  status: string;
  onAccept: (e: MouseEvent) => Promise<void>;
  isActivation: boolean;
  isRequestProcessing: boolean;
  isFetchingDetails: boolean;
  cardColor: string;
};

const CrmBonusDetails: FC<BsBonusDetailsType> = ({
  bonus,
  status,
  onAccept,
  isActivation,
  isRequestProcessing,
  isFetchingDetails,
  cardColor
}) => {
  const { t, f } = useI18n();
  const {
    bonusDescription,
    bonusDetailsList,
    isShowButton,
    progressBarStatus,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    expireTime,
    buttonType,
    isWagerEnabled
  } = bonus;

  const navMenuVisible = useIsNavMenuVisible();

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
        <Box padding="0 0 m 0">
          <StatusLabel status={status} allRounded={true} />
        </Box>
        <BonusProgressDetails
          detailsList={bonusDetailsList}
          className={styles.bonusDetails}
        />
        {isCountdownTimerEnabled && expireTime?.ms && (
          <BonusCountdownTimer
            time={expireTime.ms - f.getDateTime().toMillis()}
            title={countdownTimerTitle}
            className={styles.countdownTimer}
            titlePosition="top"
          />
        )}
        <WagerProgressBar
          bonus={bonus}
          status={progressBarStatus}
          isWagerEnabled={isWagerEnabled}
          className={styles.progressBar}
          classNames={{
            wageringProgressBar: styles.wageringProgressBar
          }}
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
                data-testid="CrmBonusDetails-content"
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
          <ActionButton
            fullWidth={true}
            className={styles.acceptButton}
            status={status}
            onClick={onAccept}
            title={t(`web.personaloffice.bonuses.button.${buttonType}`)}
            isActivation={isActivation}
            isRequestProcessing={isRequestProcessing}
            {...CARD_COLOR_TO_ACTION_BTN_PROPS[cardColor]}
          />
        </Box>
      )}
    </Box>
  );
};

export default CrmBonusDetails;
