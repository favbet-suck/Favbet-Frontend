import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const GamesHeader = ({
  title,
  viewAll,
  onViewAllClick,
  classNames = {},
  withSliderArrow,
  onClickArrowLeft,
  onClickArrowRight,
  arrowActiveStatus = {},
  handleClearAll
}) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { headerTitleClassName, headerTitleWrapperClassName } = classNames;
  const { isRightArrowHidden, isLeftArrowHidden } = arrowActiveStatus;

  return (
    <Box
      className={clsx(styles.wrapper, headerTitleWrapperClassName)}
      align="center"
      justify="between"
    >
      <Box align="center">
        {title && (
          <AText
            breed="B"
            size="xl"
            color="txt_color_1"
            component="p"
            className={clsx([styles.title, headerTitleClassName])}
          >
            {t(title)}
          </AText>
        )}
      </Box>
      {handleClearAll && !isDesktop && (
        <Button
          onClick={handleClearAll}
          size="s"
          actionType="color2"
          className={styles.clearAll}
        >
          {t('casinoGames.searchPopup.clearAll')}
        </Button>
      )}

      {viewAll && (
        <LocalizedLink
          to={viewAll}
          className={styles.link}
          onClick={onViewAllClick}
        >
          <Box align="center" className={styles.viewAll}>
            <AText breed="BU" size="m">
              {t('header.announcements.view.all')}
            </AText>
            <Icon
              size="s"
              name="icons/general/right_s"
              className={styles.icon}
            />
          </Box>
        </LocalizedLink>
      )}
      {withSliderArrow && (
        <Box align="center" gap="m" className={styles.sliderArrowBlock}>
          <Icon
            size="s"
            name="icons/general/left_s"
            className={clsx([
              styles.arrowIcon,
              isLeftArrowHidden && styles.arrowIconOpacity
            ])}
            onClick={!isLeftArrowHidden && onClickArrowLeft}
          />
          <Icon
            size="s"
            name="icons/general/right_s"
            className={clsx([
              styles.arrowIcon,
              isRightArrowHidden && styles.arrowIconOpacity
            ])}
            onClick={!isRightArrowHidden && onClickArrowRight}
          />
        </Box>
      )}
    </Box>
  );
};
