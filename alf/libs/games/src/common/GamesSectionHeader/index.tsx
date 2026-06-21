import React from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { GAMES_COUNTER_DISPLAY_TRESHOLD } from '../../constants';
import { useGetCasinoLobbyConfigs } from '../../hooks';
import { CustomSliderArrows } from '../CustomSliderArrows';
import { GamesSectionHeaderProps } from './types';

import styles from './index.module.css';

const GamesSectionHeader: React.FC<GamesSectionHeaderProps> = ({
  title,
  viewAll,
  onViewAllClick,
  className,
  classNames = {},
  withSliderArrow,
  onClickArrowLeft,
  onClickArrowRight,
  arrowActiveStatus,
  totalGamesAmount
}) => {
  const { t } = useI18n();
  const { isDesktopHorizontalScroll, areGamesCardsMinimised } =
    useGetCasinoLobbyConfigs();

  const {
    searchGameSectionTitle = '',
    searchGameSectionTitleWrapper = '',
    realTimeWinsTitleWrapper = ''
  } = classNames;

  const gameAmountToDisplay =
    totalGamesAmount && totalGamesAmount > GAMES_COUNTER_DISPLAY_TRESHOLD
      ? `(${totalGamesAmount})`
      : '';

  return (
    <Box
      className={clsx([
        styles.wrapper,
        (isDesktopHorizontalScroll || areGamesCardsMinimised) &&
          styles.wrapperGamesCardsScrollable,
        searchGameSectionTitleWrapper,
        realTimeWinsTitleWrapper,
        className
      ])}
      align="center"
      justify="between"
      data-role="category-header"
    >
      {title && (
        <AText
          breed="BU"
          color="txt_color_3"
          size="2xl"
          className={clsx(
            styles.title,
            classNames?.title,
            searchGameSectionTitle
          )}
          data-role="category-header-text"
        >
          {t(title)}
        </AText>
      )}
      <Box align="center" data-role="category-section-right" gap="m">
        {viewAll && (
          <Button
            component={LocalizedLink}
            to={viewAll}
            className={styles.link}
            onClick={onViewAllClick}
            data-role="view-all-link"
            actionType="color6"
            intent="tertiary"
          >
            <AText
              breed="BU"
              size="m"
              color="btn_quaternary_color_2"
              data-role="view-all-text"
            >
              {t('header.announcements.view.all', [gameAmountToDisplay])}
            </AText>
          </Button>
        )}
        {withSliderArrow && (
          <CustomSliderArrows
            onClickArrowLeft={onClickArrowLeft}
            onClickArrowRight={onClickArrowRight}
            arrowActiveStatus={arrowActiveStatus}
          />
        )}
      </Box>
    </Box>
  );
};

export default GamesSectionHeader;
