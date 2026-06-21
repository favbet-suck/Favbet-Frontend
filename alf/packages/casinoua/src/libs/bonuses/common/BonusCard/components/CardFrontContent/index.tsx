import { FC } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { CARD_COLOR_TO_THEME_COLOR } from '../../../../constants';
import { TimeValue } from '../../../../types';
import { BonusCountdownTimer } from '../../../BonusCountdownTimer';
import StatusLabel from '../../../StatusLabel';
import { BonusTitle } from '../BonusTitle';

import styles from './index.module.css';

type CardBackContentType = {
  status: string;
  name: string;
  id?: string | number;
  isBonusDetailsLinkVisible: boolean;
  isBsBonus?: boolean;
  expireTime: TimeValue;
  countdownTimerTitle: string;
  isCountdownTimerEnabled: boolean;
  onOpenDetails: () => void;
  onCardSideSwitch: () => void;
  cardColor: string;
};

export const CardFrontContent: FC<CardBackContentType> = ({
  status,
  name = '',
  id,
  isBonusDetailsLinkVisible,
  isBsBonus,
  expireTime,
  countdownTimerTitle,
  isCountdownTimerEnabled,
  onOpenDetails = noop,
  onCardSideSwitch = noop,
  cardColor
}) => {
  const handleInfoClick = () => {};
  const { f } = useI18n();

  return (
    <Box
      align="start"
      className={styles.frontContent}
      justify="between"
      direction="column"
    >
      <Box className={styles.frontContentTopInfo} onClick={onCardSideSwitch}>
        <StatusLabel status={status} className={styles.statusTag} />

        <Button
          intent="quaternary"
          onClick={handleInfoClick}
          actionType="color2"
          size="m"
          className={clsx([styles.infoButton])}
          data-testid="bonus-card-button"
        >
          <Icon
            className={styles.infoIcon}
            size="l"
            color="accent_color_6"
            name="icons/general/state/info2"
          />
          <Icon
            size="l"
            color="accent_color_6"
            name="icons/general/state/info"
            className={styles.infoIconFilled}
          />
        </Button>
      </Box>
      <Box className={styles.frontContentBottomInfo} direction="column">
        <Box className={styles.contentBottomInfoBg} />
        <Box
          direction="column"
          className={styles.frontContentBottomInfoContent}
        >
          {isCountdownTimerEnabled && expireTime?.ms && (
            <BonusCountdownTimer
              time={expireTime.ms - f.getDateTime().toMillis()}
              title={countdownTimerTitle}
            />
          )}
          <Box
            justify="between"
            align="center"
            padding="s 0"
            onClick={isBonusDetailsLinkVisible ? onOpenDetails : noop}
            className={clsx([isBonusDetailsLinkVisible && styles.detailsLink])}
          >
            <BonusTitle
              isBsBonus={isBsBonus}
              id={id}
              name={name}
              color={CARD_COLOR_TO_THEME_COLOR[cardColor]}
            />
            {isBonusDetailsLinkVisible && (
              <Box align="center">
                <Icon
                  name="icons/general/right_s"
                  size="m"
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
