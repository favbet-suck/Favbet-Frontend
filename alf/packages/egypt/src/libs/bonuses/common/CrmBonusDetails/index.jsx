import { isEmpty } from 'lodash-es';
import { AText, Box, Overlay } from '@alf/uikit';
import { BONUS_DETAILS_KEYS, fundsStates } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BonusButton } from '../BonusButton';
import { BonusImage } from '../BonusCard/common/BonusImage';
import { ExpireTime } from '../BonusCard/components/CardFrontContent/components/ExpireTime';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { BonusProgressDetails } from '../BonusProgressDetails';
import { CashbackBonusDetails } from '../CashbackBonusDetails';
import { RemainFreeSpinsProgressBar } from '../RemainFreeSpinsProgressBar';
import StatusLabel from '../StatusLabel';
import { WagerProgressBar } from '../WagerProgressBar';

import styles from './index.module.css';

const CrmBonusDetails = ({
  bonus,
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
    isWagerEnabled,
    progressBarStatus,
    isReleased
  } = bonus;

  const isShowExpireTime =
    isExpireTimeEnabled ||
    bonus.isExpireTimeEnabled ||
    (bonus.typeCheckingBonusType === 'crm_funds' &&
      fundsStates.BONUS_ACTVATED === bonus.state);

  const bonusDetailsWager = [
    ...bonusDetails,
    ...(hideWager || isReleased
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
      {!isCountdownTimerEnabled && isShowExpireTime && (
        <ExpireTime isShowLabel={false} expireTime={expireTime?.ms} />
      )}
      <WagerProgressBar
        bonus={bonus}
        status={progressBarStatus}
        isWagerEnabled={isWagerEnabled}
      />
      {isReleased && (
        <RemainFreeSpinsProgressBar bonus={bonus} status={status} />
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
