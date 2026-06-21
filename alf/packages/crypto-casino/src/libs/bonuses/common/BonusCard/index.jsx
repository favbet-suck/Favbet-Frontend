import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { BonusButton } from '../BonusButton';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { RemainFreeSpinsProgressBar } from '../RemainFreeSpinsProgressBar';
import { StatusLabel } from '../StatusLabel';
import { WagerProgressBar } from '../WagerProgressBar';
import { BonusCardIcon } from './common/BonusCardIcon';
import { BonusTitle } from './common/BonusTitle';
import { InfoButton } from './common/InfoButton';
import { RewardInfoWrapper } from './common/RewardInfoWrapper';

import styles from './index.module.css';

export const BonusCard = ({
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
  expireTime,
  isRequestProcessing,
  isReleased,
  classNames = {},
  detailsList,
  minDepositValue,
  actionButton,
  type,
  rewardInfo,
  cashbackInfo,
  isPotentialBonusStatus,
  showExpiredBlock
}) => {
  const { t, f } = useI18n();
  const { bonusCard = '' } = classNames;

  const isTimerActive = isCountdownTimerEnabled && expireTime?.ms;

  const isTimerVisible =
    isTimerActive && !isWagerEnabled && !isReleased && !cashbackInfo;

  return (
    <Box className={clsx([styles.bonusCard, bonusCard])} datarole="bonus-card">
      <Box className={styles.card}>
        <InfoButton onClick={openDetails} />
        <Box direction="column" className={styles.cardContent}>
          <Box className={styles.contentTop}>
            <BonusCardIcon
              bonus={bonus}
              oldImageUrl={imageUrl}
              status={status}
            />
            <Box direction="column" gap="xxs" justify="center" flex="1">
              <BonusTitle bonus={bonus} />
              <Box gap="xs" className={styles.bonusData}>
                <Box flex="1" wrap="wrap" gap="xs">
                  {isPotentialBonusStatus && minDepositValue && (
                    <AText className={styles.depositValue}>
                      {minDepositValue}
                    </AText>
                  )}
                  <StatusLabel
                    alternativeColorsSetEnabled={true}
                    type={type}
                    status={status}
                    textSize="s"
                    className={clsx(styles.labelWrap)}
                    classNames={{ labelContainer: styles.labelContainer }}
                  />
                </Box>
                {isTimerActive &&
                  (isWagerEnabled || isReleased || cashbackInfo) && (
                    <RewardInfoWrapper
                      removeDecor={true}
                      classNames={{
                        wrapperClassName: styles.highTimerWrapper,
                        containerClassName: styles.highTimerContainer
                      }}
                    >
                      <BonusCountdownTimer
                        time={expireTime.ms - f.getDateTime().toMillis()}
                        title={countdownTimerTitle}
                        isBonusCard={true}
                      />
                    </RewardInfoWrapper>
                  )}
              </Box>
            </Box>
          </Box>

          <Box className={styles.contentBottom} direction="column">
            <Box className={styles.spacer} />
            <Box
              direction="column"
              className={clsx([
                styles.wagerTimer,
                styles[`wagerTimer_${status}`]
              ])}
            >
              {isTimerVisible && (
                <RewardInfoWrapper>
                  <BonusCountdownTimer
                    time={expireTime.ms - f.getDateTime().toMillis()}
                    title={countdownTimerTitle}
                    isBonusCard={true}
                  />
                </RewardInfoWrapper>
              )}

              {!rewardInfo && (
                <WagerProgressBar
                  bonus={bonus}
                  isWagerEnabled={isWagerEnabled}
                  status={progressBarStatus}
                />
              )}

              {isReleased && (
                <RemainFreeSpinsProgressBar
                  bonus={bonus}
                  status={progressBarStatus}
                />
              )}
            </Box>

            {(rewardInfo || cashbackInfo) && (
              <RewardInfoWrapper>
                <AText color="accent_color_2" className={styles.rewardInfo}>
                  {rewardInfo || cashbackInfo}
                </AText>
              </RewardInfoWrapper>
            )}

            {showExpiredBlock && (
              <RewardInfoWrapper>
                <AText color="txt_color_2" size="s">
                  {t('web.personaloffice.bonuses.expired.title')}
                </AText>
              </RewardInfoWrapper>
            )}

            {/* This block is used as buffer between wager bar and button if content from above pushes bottom content down */}
            <Box className={styles.spacer} />

            <BonusButton
              status={status}
              isShowButton={isShowButton}
              onAccept={onAccept}
              buttonTitle={buttonTitle}
              isActivation={isActivation}
              isRequestProcessing={isRequestProcessing}
              classNames={{ cardButton: clsx(actionButton, styles.button) }}
              detailsList={detailsList}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
