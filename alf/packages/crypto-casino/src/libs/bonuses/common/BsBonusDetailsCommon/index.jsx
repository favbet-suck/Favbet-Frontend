import { useContext } from 'react';
import { AText, Box, Overlay } from '@alf/uikit';
import {
  BonusContent,
  bsBonusesAggregatedStatusesMap,
  SPLIT_BONUS_STATES
} from '@namespace/bonuses';
import { SiteSettingsContext } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { getBonusImageByType } from '../../../../utils/getBonusImageByType';
import { BonusButton } from '../BonusButton';
import { BonusImage } from '../BonusCard/common/BonusImage';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { BonusProgressDetails } from '../BonusProgressDetails';
import { StatusLabel } from '../StatusLabel';
import { WagerProgressBar } from '../WagerProgressBar';

import styles from './index.module.css';

export const BsBonusDetailsCommon = ({
  bonusDetails,
  isFetchingDetails,
  onAccept,
  isRequestProcessing
}) => {
  const [settings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings || {};
  const { bonuses = {} } = otherSettings;
  const { isShowMultilangImages = false, isShowFundsImages = false } = bonuses;
  const { f, t, language } = useI18n();

  const {
    state,
    expireTime,
    isShowButton,
    buttonType,
    isWagerEnabled,
    progressBarStatus,
    isCountdownTimerEnabled,
    bonusDetailsList,
    type,
    bonusType,
    bonusImageType,
    isActivation
  } = bonusDetails;

  const status = bsBonusesAggregatedStatusesMap[state];

  const bonusDetailsHidden =
    bonusDetails.isSplitBsBonus &&
    SPLIT_BONUS_STATES.includes(bonusDetails.status);

  const bonusImageUrl = getBonusImageByType({
    bonusType,
    bonusImageType,
    isShowFundsImages,
    isShowMultilangImages,
    language
  });

  if (isFetchingDetails) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }

  const bonusContent = (
    <>
      {isCountdownTimerEnabled && expireTime != null && (
        <BonusCountdownTimer
          time={expireTime.ms - f.getDateTime().toMillis()}
        />
      )}
      <WagerProgressBar
        bonus={bonusDetails}
        isWagerEnabled={isWagerEnabled}
        status={progressBarStatus}
        isBonusDetails={true}
      />
      {!bonusDetailsHidden && (
        <BonusProgressDetails
          detailsList={bonusDetailsList}
          isBonusDetails={true}
        />
      )}
    </>
  );

  return (
    <Box direction="column" className={styles.root}>
      <Box className={styles.wrapper} direction="column">
        <BonusImage imageUrl={bonusImageUrl} status={status} />
        <Box
          className={styles.cardWrapper}
          direction="column"
          justify="between"
        >
          <StatusLabel status={status} allRounded={true} type={type} />

          <Box direction="column" gap="m" className={styles.desktopContent}>
            {bonusContent}
          </Box>
        </Box>
      </Box>
      <Box direction="column" gap="m" className={styles.mobileContent}>
        {bonusContent}
      </Box>
      <Box margin="0 m m m" direction="column">
        <BonusButton
          status={status}
          isShowButton={isShowButton}
          onAccept={onAccept}
          buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
          isActivation={isActivation}
          isRequestProcessing={isRequestProcessing}
          detailsList={bonusDetailsList}
        />
        <Box direction="column" align="start" top="ms">
          <AText breed="B" size="m" color="po_txt_color_1">
            {t('web.personaloffice.bonuses.description')}
          </AText>
          <BonusContent bonusDetails={bonusDetails} needToValidAmounts={true} />
        </Box>
      </Box>
    </Box>
  );
};
