import { FC, MouseEvent, useRef } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { Box, Button, useOnClickOutside } from '@alf/uikit';
import {
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType
} from '@namespace/bonuses';
import { Icon } from '@namespace/icons2';
import {
  CARD_COLOR_TO_ACTION_BTN_PROPS,
  CARD_COLOR_TO_THEME_COLOR
} from '../../../../constants';
import { BonusDetailsItem } from '../../../../types';
import { ActionButton } from '../../../ActionButton';
import { BonusProgressDetails } from '../../../BonusProgressDetails';
import { RemainFreeSpinsProgressBar } from '../../../RemainFreeSpinsProgressBar';
import { WagerProgressBar } from '../../../WagerProgressBar';
import { BonusTitle } from '../BonusTitle';

import styles from './index.module.css';

type CardBackContentType = {
  status: string;
  name: string;
  detailsList: BonusDetailsItem[];
  id?: string | number;
  isBsBonus?: boolean;
  onCardSideSwitch: () => void;
  bonus:
    | DoubleNormalizedBsBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmFundsBonusType;
  isHideProgressBar: boolean;
  isWagerEnabled: boolean;
  progressBarStatus: string;
  isReleased?: boolean;
  isShowButton: boolean;
  onAccept: (e: MouseEvent) => void;
  buttonTitle: string;
  isActivation?: boolean;
  isRequestProcessing: boolean;
  cardColor: string;
};

export const CardBackContent: FC<CardBackContentType> = ({
  status,
  name = '',
  detailsList,
  id,
  isBsBonus,
  onCardSideSwitch = noop,
  bonus,
  isHideProgressBar,
  isWagerEnabled,
  progressBarStatus,
  isReleased,
  isShowButton,
  onAccept,
  buttonTitle,
  isActivation,
  isRequestProcessing,
  cardColor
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
      <Button
        data-testid="card-side-switch-button"
        intent="quaternary"
        onClick={onCardSideSwitch}
        actionType="color2"
        size="m"
        className={styles.closeButton}
      >
        <Icon size="m" color="accent_color_6" name="icons/general/close" />
      </Button>
      <Box
        className={styles.content}
        direction="column"
        align="center"
        justify="between"
      >
        <Box direction="column" align="center" className={styles.contentTop}>
          <Box padding="0 m">
            <BonusTitle
              isBsBonus={isBsBonus}
              id={id}
              name={name}
              color={CARD_COLOR_TO_THEME_COLOR[cardColor]}
              breed="B"
              size="s"
              align="center"
            />
          </Box>
          <Box className={styles.progressDetailsWrapper}>
            <BonusProgressDetails
              detailsList={detailsList}
              className={styles.bonusDetails}
            />
          </Box>
          {!isHideProgressBar && (
            <Box
              direction="column"
              className={clsx([
                styles.wagerTimer,
                styles[`wagerTimer_${status}`]
              ])}
            >
              {'outputMaxTotal' in bonus && ( // FundsBonusType
                <WagerProgressBar
                  bonus={bonus}
                  isWagerEnabled={isWagerEnabled}
                  status={progressBarStatus}
                />
              )}
              {'isReleased' in bonus &&
                isReleased &&
                bonus.typeCheckingBonusType === 'crm_free_spins' && ( // FreeSpinBonusType
                  <RemainFreeSpinsProgressBar
                    bonus={bonus}
                    status={progressBarStatus}
                  />
                )}
            </Box>
          )}
        </Box>
        <Box align="center" className={styles.contentBottom}>
          {isShowButton && (
            <ActionButton
              onClick={onAccept}
              status={status}
              title={buttonTitle}
              isActivation={isActivation}
              isRequestProcessing={isRequestProcessing}
              fullWidth={true}
              {...CARD_COLOR_TO_ACTION_BTN_PROPS[cardColor]}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};
