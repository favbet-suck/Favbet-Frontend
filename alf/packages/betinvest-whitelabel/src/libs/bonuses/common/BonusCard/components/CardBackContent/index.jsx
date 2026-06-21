import { useRef } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { Box, useOnClickOutside } from '@alf/uikit';
import { CARD_COLOR_TO_THEME_COLOR } from '../../../../constants';
import { BonusButton } from '../../../BonusButton';
import { BonusProgressDetails } from '../../../BonusProgressDetails';
import { CashbackBonusDetails } from '../../../CashbackBonusDetails';
// import { RemainFreeSpinsProgressBar } from '../../../RemainFreeSpinsProgressBar';
import { WagerProgressBar } from '../../../WagerProgressBar';
import { BonusTitle } from '../../common/BonusTitle';
import { InfoButton } from '../../common/InfoButton';

import styles from './index.module.css';

export const CardBackContent = ({
  status,
  name = '',
  detailsList,
  id,
  bonusType,
  onCardSideSwitch = noop,
  bonus,
  isWagerEnabled,
  progressBarStatus,
  // isReleased,
  isShowButton,
  onAccept,
  buttonTitle,
  isActivation,
  isRequestProcessing,
  actionButton,
  cardColor,
  onOpenDetails
}) => {
  const wrapperRef = useRef(null);

  useOnClickOutside(() => onCardSideSwitch(), wrapperRef);
  return (
    <Box
      className={clsx([styles.wrapper, styles[`wrapper_${cardColor}`]])}
      direction="column"
      ref={wrapperRef}
    >
      <Box className={styles.wrapperBg} />
      <InfoButton onClick={onOpenDetails} />
      <Box
        className={styles.content}
        direction="column"
        align="center"
        justify="between"
      >
        <Box direction="column" className={styles.contentTop}>
          <BonusTitle
            bonusType={bonusType}
            id={id}
            name={name}
            color={CARD_COLOR_TO_THEME_COLOR[cardColor]}
            className={styles.title}
          />
          {bonus.isCashback ? (
            <CashbackBonusDetails
              detailsList={detailsList}
              className={styles.bonusDetails}
            />
          ) : (
            <BonusProgressDetails
              detailsList={detailsList}
              className={styles.bonusDetails}
              wagerOnSeparateLine={true}
            />
          )}
        </Box>
        <Box className={styles.contentBottom} direction="column">
          <Box
            direction="column"
            className={clsx([
              styles.wagerTimer,
              styles[`wagerTimer_${status}`]
            ])}
          >
            <WagerProgressBar
              bonus={bonus}
              isWagerEnabled={isWagerEnabled}
              status={progressBarStatus}
            />
            {/* {isReleased && ( */}
            {/*  <RemainFreeSpinsProgressBar */}
            {/*    bonus={bonus} */}
            {/*    status={progressBarStatus} */}
            {/*  /> */}
            {/* )} */}
          </Box>

          <BonusButton
            status={status}
            isShowButton={isShowButton}
            onAccept={onAccept}
            buttonTitle={buttonTitle}
            isActivation={isActivation}
            isRequestProcessing={isRequestProcessing}
            classNames={{ cardButton: actionButton }}
            detailsList={detailsList}
          />
        </Box>
      </Box>
    </Box>
  );
};
