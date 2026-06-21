import { MouseEvent } from 'react';
import { Box, ButtonActionTypes, ButtonIndents, DataCard } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import {
  BonusDetailItem,
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType,
  NormalizedCrmRiskFreeBonusType,
  NormalizedJackpotBonusType
} from '../../types';
import { AcceptBonusButton } from '../AcceptBonusButton';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { RemainFreeSpinsProgressBar } from '../RemainFreeSpinsProgressBar';
import { WagerProgressBar } from '../WagerProgressBar';
import { CardContent } from './components/CardContent';

import styles from './index.module.css';

type Props = {
  bonus:
    | NormalizedCrmFundsBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmRiskFreeBonusType
    | DoubleNormalizedBsBonusType
    | NormalizedJackpotBonusType;
  onAccept: (e: MouseEvent) => Promise<void> | void;
  isShowButton: boolean;
  buttonTitle: string;
  progressBarStatus?: string;
  isWagerEnabled?: boolean;
  status: string;
  imageUrl?: string;
  countdownTimerTitle: string;
  isCountdownTimerEnabled: boolean;
  isExpireTimeEnabled?: boolean;
  isActivation?: boolean;
  openDetails?: () => void;
  detailsList: BonusDetailItem[];
  bonusName: string;
  bonusModelId?: number;
  expireTime?: {
    ms: number;
  };
  isRequestProcessing: boolean;
  isReleased?: boolean;
  classNames?: Record<string, string>;
  actionButtonActionType?: ButtonActionTypes;
  isBsBonus?: boolean;
  intent?: ButtonIndents;
  children?: React.ReactNode;
  cardType?: string;
};

export const BonusCard = getPartnerComponent(
  ({
    bonus,
    onAccept,
    isShowButton,
    buttonTitle,
    progressBarStatus,
    isWagerEnabled,
    status,
    imageUrl,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    isActivation,
    openDetails,
    detailsList,
    bonusName,
    bonusModelId,
    expireTime,
    isRequestProcessing,
    isReleased,
    classNames = {},
    actionButtonActionType,
    isBsBonus,
    intent,
    children,
    cardType
  }: Props) => {
    const { f } = useI18n();
    const {
      labelContainer = '',
      labelText = '',
      actionButton = '',
      bonusCard = ''
    } = classNames;

    return (
      <DataCard
        className={`${styles.bonusCard} ${
          !isWagerEnabled && !isShowButton ? styles.trimCard : ''
        } ${bonusCard}`}
        onClick={openDetails}
        data-role="bonus-card"
      >
        <>
          <CardContent
            bonus={bonus}
            status={status}
            name={bonusName}
            imageUrl={imageUrl}
            id={bonusModelId}
            detailsList={detailsList}
            classNames={{ labelContainer, labelText }}
            isBonusDetailsLinkVisible={Boolean(openDetails)}
            isBsBonus={isBsBonus}
            cardType={cardType}
          />
          {((isCountdownTimerEnabled && expireTime?.ms) ||
            isWagerEnabled ||
            isReleased) && (
            <Box
              direction="column"
              className={styles.wagerTimer}
              data-role="bonus-count-down-wrapper"
            >
              {isCountdownTimerEnabled && expireTime?.ms && (
                <BonusCountdownTimer
                  time={expireTime.ms - f.getDateTime().toMillis()}
                  title={countdownTimerTitle}
                />
              )}
              <WagerProgressBar
                bonus={
                  bonus as
                    | NormalizedCrmFreeSpinBonusType
                    | NormalizedCrmFundsBonusType
                    | DoubleNormalizedBsBonusType
                }
                isWagerEnabled={isWagerEnabled}
                status={progressBarStatus}
              />
              {isReleased && (
                <RemainFreeSpinsProgressBar
                  bonus={bonus as NormalizedCrmFreeSpinBonusType}
                  status={progressBarStatus}
                />
              )}
            </Box>
          )}
          {(Boolean(openDetails) || isShowButton) && (
            <Box
              align="center"
              justify="end"
              className={styles.rightBlock}
              data-role="bonus-card-right-block"
            >
              {isShowButton && (
                <div
                  className={styles.bonusActionButtonContainer}
                  data-role="bonus-card-action-container"
                >
                  <AcceptBonusButton
                    onClick={onAccept}
                    status={status}
                    title={buttonTitle}
                    isActivation={isActivation}
                    isRequestProcessing={isRequestProcessing}
                    className={actionButton}
                    actionType={actionButtonActionType}
                    intent={intent}
                  />
                </div>
              )}
              {Boolean(openDetails) && (
                <div
                  data-testid="open-details-icon"
                  className={styles.detailsLinkBlock}
                  data-role="open-details-icon-wrapper"
                >
                  <Icon
                    size="l"
                    name="icons/general/nav/go-to"
                    color="po_line_1"
                  />
                </div>
              )}
            </Box>
          )}
          {children}
        </>
      </DataCard>
    );
  },
  ELEMENT_NAMES.BONUS_CARD
);
