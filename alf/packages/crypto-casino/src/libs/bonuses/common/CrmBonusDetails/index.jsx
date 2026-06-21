import { isEmpty } from 'lodash-es';
import { AText, Box, Overlay } from '@alf/uikit';
import { BONUS_DETAILS_KEYS } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BonusButton } from '../BonusButton';
import { BonusImage } from '../BonusCard/common/BonusImage';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { BonusProgressDetails } from '../BonusProgressDetails';
import { CashbackBonusDetails } from '../CashbackBonusDetails';
import { ExpireTime } from '../ExpireTime';
import { RemainFreeSpinsProgressBar } from '../RemainFreeSpinsProgressBar';
import { StatusLabel } from '../StatusLabel';

import styles from './index.module.css';

const CrmBonusDetails = ({
  bonus,
  preparedBonusDetails,
  status,
  onAccept,
  isActivation,
  isRequestProcessing,
  isFetchingDetails,
  hideWager = false,
  type
}) => {
  const { f, t, language } = useI18n();

  const { bonuses = {} } = useOtherSettings();
  const { isShowMultilangImages = false } = bonuses;

  const {
    bonusDescription,
    bonusDetailsList: bonusDetails,
    isShowButton,
    isCountdownTimerEnabled,
    expireTime,
    buttonType,
    imageUrl,
    isExpireTimeEnabled,
    isCashback,
    isReleased
  } = bonus;

  const bonusDetailsWager = preparedBonusDetails || [
    ...bonusDetails,
    ...(hideWager
      ? []
      : [
          {
            key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
            name: t('web.personalOffice.bonuses.wagerAmount'),
            value: t('web.personalOffice.bonuses.wagerNo'),
            isDisplay: true
          }
        ])
  ];

  if (isFetchingDetails) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }

  const bonusImageUrl =
    imageUrl ||
    `/images/bonuses/${
      isShowMultilangImages ? `${language}/` : ''
    }${isCashback ? 'cashback.png' : 'freespins.png'}`;

  const bonusContent = (
    <>
      {isCountdownTimerEnabled && expireTime != null && (
        <BonusCountdownTimer
          time={expireTime.ms - f.getDateTime().toMillis()}
        />
      )}
      {!isCountdownTimerEnabled && isExpireTimeEnabled && (
        <ExpireTime expireTime={expireTime?.ms} />
      )}
      {isReleased && (
        <RemainFreeSpinsProgressBar
          bonus={bonus}
          status={bonus.progressBarStatus}
          isBonusDetails={true}
        />
      )}
      {!isCashback ? (
        <BonusProgressDetails
          detailsList={bonusDetailsWager}
          isBonusDetails={true}
        />
      ) : (
        <CashbackBonusDetails
          detailsList={bonusDetails}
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
          detailsList={isCashback ? bonusDetails : bonusDetailsWager}
        />

        {!isEmpty(bonusDescription) && !isFetchingDetails && (
          <Box direction="column" align="start" top="ms">
            <AText breed="B" size="m" color="po_txt_color_1">
              {t('web.personaloffice.bonuses.description')}
            </AText>
            <div
              className={styles.content}
              dangerouslySetInnerHTML={{ __html: bonusDescription }}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default CrmBonusDetails;
