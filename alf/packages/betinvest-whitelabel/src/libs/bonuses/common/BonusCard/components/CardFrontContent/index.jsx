import clsx from 'clsx';
import { noop } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { CARD_COLOR_TO_THEME_COLOR } from '../../../../constants';
import { BonusCountdownTimer } from '../../../BonusCountdownTimer';
import StatusLabel from '../../../StatusLabel';
import { BonusTitle } from '../../common/BonusTitle';
import { InfoButton } from '../../common/InfoButton';
import { ExpireTime } from './components/ExpireTime';

import styles from './index.module.css';

export const CardFrontContent = ({
  status,
  name = '',
  id,
  classNames,
  isBonusDetailsLinkVisible,
  bonusType,
  expireTime,
  countdownTimerTitle,
  isCountdownTimerEnabled,
  isExpireTimeEnabled,
  onOpenDetails = noop,
  onCardSideSwitch = noop,
  cardColor,
  type
}) => {
  const { f } = useI18n();

  return (
    <Box
      align="start"
      className={styles.frontContent}
      justify="between"
      direction="column"
    >
      <Box className={styles.frontContentTopInfo} onClick={onCardSideSwitch}>
        <StatusLabel
          type={type}
          status={status}
          className={styles.statusTag}
          classNames={classNames}
        />
        <InfoButton onClick={onOpenDetails} />
      </Box>
      <Box
        className={styles.frontContentBottomInfo}
        direction="column"
        onClick={onCardSideSwitch}
      >
        <Box
          className={clsx([
            styles.contentBottomInfoBg,
            isCountdownTimerEnabled && styles.countdownTimerEnabled
          ])}
        />
        <Box
          direction="column"
          className={styles.frontContentBottomInfoContent}
        >
          {isCountdownTimerEnabled && expireTime?.ms && (
            <BonusCountdownTimer
              time={expireTime.ms - f.getDateTime().toMillis()}
              title={countdownTimerTitle}
              isEnabled={true}
            />
          )}
          <Box className={styles.expireTimeWrapper}>
            {!isCountdownTimerEnabled && isExpireTimeEnabled && (
              <ExpireTime
                expireTime={expireTime?.ms}
                className={styles.timeWrapper}
              />
            )}
          </Box>
          <Box
            justify="between"
            align="center"
            padding="xs 0 0 0"
            onClick={isBonusDetailsLinkVisible ? onOpenDetails : noop}
            className={clsx([isBonusDetailsLinkVisible && styles.detailsLink])}
          >
            <BonusTitle
              bonusType={bonusType}
              id={id}
              name={name}
              color={CARD_COLOR_TO_THEME_COLOR[cardColor]}
            />
            {isBonusDetailsLinkVisible && (
              <Box align="center" className={styles.arrowIconWrapper}>
                <Icon
                  name="icons/general/nav/right"
                  size="s"
                  color={CARD_COLOR_TO_THEME_COLOR[cardColor]}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
