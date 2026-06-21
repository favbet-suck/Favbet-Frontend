import { FC, MouseEvent, ReactNode, useState } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType
} from '@namespace/bonuses';
import { BONUS_CARD_COLORS } from '../../constants';
import { BonusDetailsItem, TimeValue } from '../../types';
import { BonusImage } from './components/BonusImage';
import { CardBackContent } from './components/CardBackContent';
import { CardFrontContent } from './components/CardFrontContent';

import styles from './index.module.css';

type BonusCardType = {
  bonus:
    | DoubleNormalizedBsBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmFundsBonusType;
  onAccept: (e: MouseEvent) => void | Promise<void>;
  isShowButton: boolean;
  buttonTitle: string;
  progressBarStatus: string;
  isHideProgressBar?: boolean;
  isWagerEnabled: boolean;
  status: string;
  countdownTimerTitle: string;
  isCountdownTimerEnabled: boolean;
  isActivation?: boolean;
  openDetails: () => void;
  detailsList: BonusDetailsItem[];
  bonusName: string;
  templateId?: number | string;
  imageUrl: string;
  expireTime: TimeValue;
  isRequestProcessing: boolean;
  isReleased?: boolean;
  isBsBonus?: boolean;
  children?: ReactNode;
  cardColor: string;
};

const BonusCard: FC<BonusCardType> = ({
  bonus,
  onAccept,
  isShowButton,
  buttonTitle,
  progressBarStatus,
  isHideProgressBar = false,
  isWagerEnabled,
  status,
  countdownTimerTitle,
  isCountdownTimerEnabled,
  isActivation,
  openDetails,
  detailsList,
  bonusName,
  templateId,
  imageUrl,
  expireTime,
  isRequestProcessing,
  isReleased,
  isBsBonus,
  children,
  cardColor = BONUS_CARD_COLORS.BLUE
}) => {
  const [isFrontSide, setIsFrontSide] = useState(true);

  const handleCardSideSwitch = () => setIsFrontSide((val) => !val);

  return (
    <Box className={styles.bonusCard} data-role="bonus-card">
      <Box className={styles.card}>
        <Box
          className={clsx([
            styles.cardInner,
            !isFrontSide && styles.flipCardInner
          ])}
        >
          <Box className={styles.cardFront}>
            <BonusImage bonus={bonus} oldImageUrl={imageUrl} status={status} />
            <CardFrontContent
              status={status}
              name={bonusName}
              id={templateId}
              isBonusDetailsLinkVisible={Boolean(openDetails)}
              isBsBonus={isBsBonus}
              expireTime={expireTime}
              countdownTimerTitle={countdownTimerTitle}
              onOpenDetails={openDetails}
              onCardSideSwitch={handleCardSideSwitch}
              isCountdownTimerEnabled={isCountdownTimerEnabled}
              cardColor={cardColor}
            />
          </Box>
          <Box className={styles.cardBack}>
            <BonusImage bonus={bonus} oldImageUrl={imageUrl} status={status} />
            <CardBackContent
              status={status}
              name={bonusName}
              id={templateId}
              detailsList={detailsList}
              isBsBonus={isBsBonus}
              onCardSideSwitch={!isFrontSide ? handleCardSideSwitch : noop}
              bonus={bonus}
              isHideProgressBar={isHideProgressBar}
              isWagerEnabled={isWagerEnabled}
              progressBarStatus={progressBarStatus}
              isReleased={isReleased}
              isShowButton={isShowButton}
              onAccept={onAccept}
              buttonTitle={buttonTitle}
              isActivation={isActivation}
              isRequestProcessing={isRequestProcessing}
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
