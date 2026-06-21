import { useState } from 'react';
import clsx from 'clsx';
import { noop, union } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  BONUS_DETAILS_KEYS,
  BONUS_TYPE,
  fundsStates
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { BONUS_CARD_COLORS } from '../../constants';
import { BonusImage } from './common/BonusImage';
import { CardBackContent } from './components/CardBackContent';
import { CardFrontContent } from './components/CardFrontContent';

import styles from './index.module.css';

const BonusCard = ({
  bonus,
  onAccept,
  isShowButton,
  buttonTitle,
  progressBarStatus,
  isWagerEnabled,
  status,
  countdownTimerTitle,
  isCountdownTimerEnabled,
  isExpireTimeEnabled,
  isActivation,
  openDetails,
  detailsList: bonusDetailsList,
  bonusName,
  bonusId,
  imageUrl,
  expireTime,
  isRequestProcessing,
  isReleased,
  classNames = {},
  actionButtonActionType,
  bonusType,
  children,
  cardColor = BONUS_CARD_COLORS.BLUE
}) => {
  const {
    labelContainer = '',
    labelText = '',
    actionButton = '',
    bonusCard = ''
  } = classNames;

  const { t } = useI18n();
  const [isFrontSide, setIsFrontSide] = useState(true);
  const { bonuses: bonusesConfig = {} } = useOtherSettings();
  const { bonusesLabelStatus = {} } = bonusesConfig;

  const { fullBonusType } = bonus || {};

  const isShowExpireTime =
    isExpireTimeEnabled ||
    bonus.isExpireTimeEnabled ||
    (bonus.typeCheckingBonusType === 'crm_funds' &&
      fundsStates.BONUS_ACTVATED === bonus.state);

  const detailsList = [
    ...bonusDetailsList,
    ...(fullBonusType === BONUS_TYPE.CRM_FREE_SPINS
      ? [
          {
            key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
            name: t('web.personalOffice.bonuses.wagerAmount'),
            value: t('web.personalOffice.bonuses.wagerNo'),
            isDisplay: true
          }
        ]
      : [])
  ];

  const handleCardSideSwitch = () => setIsFrontSide((val) => !val);

  return (
    <Box className={clsx([styles.bonusCard, bonusCard])} data-role="bonus-card">
      <Box className={styles.card}>
        <Box
          className={clsx([
            styles.cardInner,
            !isFrontSide && styles.flipCardInner
          ])}
        >
          <Box className={styles.cardFront}>
            <BonusImage imageUrl={imageUrl} status={status} />
            <CardFrontContent
              type={union(bonusesLabelStatus[fullBonusType], bonus.type)}
              status={status}
              name={bonusName}
              id={bonusId}
              detailsList={detailsList}
              classNames={{ labelContainer, labelText }}
              isBonusDetailsLinkVisible={Boolean(openDetails)}
              bonusType={bonusType}
              expireTime={expireTime}
              countdownTimerTitle={countdownTimerTitle}
              onOpenDetails={openDetails}
              onCardSideSwitch={handleCardSideSwitch}
              isCountdownTimerEnabled={isCountdownTimerEnabled}
              isExpireTimeEnabled={isShowExpireTime}
              cardColor={cardColor}
            />
          </Box>
          <Box className={styles.cardBack}>
            <CardBackContent
              status={status}
              name={bonusName}
              id={bonusId}
              detailsList={detailsList}
              isBonusDetailsLinkVisible={Boolean(openDetails)}
              bonusType={bonusType}
              expireTime={expireTime}
              countdownTimerTitle={countdownTimerTitle}
              onOpenDetails={openDetails}
              onCardSideSwitch={!isFrontSide ? handleCardSideSwitch : noop}
              isCountdownTimerEnabled={isCountdownTimerEnabled}
              bonus={bonus}
              isWagerEnabled={isWagerEnabled}
              progressBarStatus={progressBarStatus}
              isReleased={isReleased}
              isShowButton={isShowButton}
              onAccept={onAccept}
              buttonTitle={buttonTitle}
              isActivation={isActivation}
              isRequestProcessing={isRequestProcessing}
              actionButton={actionButton}
              actionButtonActionType={actionButtonActionType}
              cardColor={cardColor}
            />
          </Box>
        </Box>
      </Box>
      {children}
    </Box>
  );
};

export default BonusCard;
