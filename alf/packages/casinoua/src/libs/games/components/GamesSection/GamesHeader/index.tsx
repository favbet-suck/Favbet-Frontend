import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type GamesHeaderProps = {
  title?: string;
  viewAll?: string;
  onViewAllClick?: () => void;
  viewAllText?: string;
  handelViewAllClick?: () => void;
  logo?: string;
  logoComponent?: React.ReactNode;
  total?: number;
  classNames?: {
    headerTitleClassName?: string;
    headerTitleWrapperClassName?: string;
    imagesRightClassName?: string;
  };
  withSliderArrow?: boolean;
  onClickArrowLeft?: () => void;
  onClickArrowRight?: () => void;
  arrowActiveStatus?: {
    isRightArrowHidden?: boolean;
    isLeftArrowHidden?: boolean;
  };
  isLogoRight?: boolean;
};

export const GamesHeader: React.FC<GamesHeaderProps> = ({
  title,
  viewAll,
  onViewAllClick,
  viewAllText = '',
  handelViewAllClick,
  logo,
  logoComponent,
  total,
  classNames = {},
  withSliderArrow,
  onClickArrowLeft,
  onClickArrowRight,
  arrowActiveStatus = {},
  isLogoRight = false
}) => {
  const { t } = useI18n();
  const {
    headerTitleClassName,
    headerTitleWrapperClassName,
    imagesRightClassName
  } = classNames;
  const { isRightArrowHidden, isLeftArrowHidden } = arrowActiveStatus;

  return (
    <Box
      className={clsx([styles.wrapper, headerTitleWrapperClassName])}
      align="center"
      justify="between"
    >
      <Box align="center">
        {logo && !isLogoRight && (
          <Box className={styles.logoWrapper} right="s">
            <img src={logo} alt={title} />
          </Box>
        )}
        {logoComponent && (
          <Box className={styles.logoWrapper} right="s">
            {logoComponent}
          </Box>
        )}
        {title && (
          <AText
            breed="BU"
            size="m"
            color="accent_color_4"
            className={clsx([styles.title, headerTitleClassName])}
          >
            {t(title)}
          </AText>
        )}
        {logo && isLogoRight && (
          <Box align="center" right="s">
            <img
              src={logo}
              className={clsx([imagesRightClassName])}
              alt={title}
            />
          </Box>
        )}
        {logoComponent && isLogoRight && (
          <Box align="center" right="s">
            {logoComponent}
          </Box>
        )}
      </Box>
      <Box className={styles.line} />
      {viewAll && (
        <LocalizedLink
          to={viewAll}
          className={styles.link}
          onClick={onViewAllClick}
        >
          <Box align="center" className={styles.viewAll}>
            {total ? (
              <AText breed="BU" size="m">
                {t('web.games.counter.all', [total])}
              </AText>
            ) : (
              <AText breed="BU" size="m">
                {t('header.announcements.view.all')}
              </AText>
            )}
            <Icon
              size="s"
              name="icons/general/right_s"
              className={styles.icon}
            />
          </Box>
        </LocalizedLink>
      )}
      {handelViewAllClick && (
        <Box className={styles.link} onClick={handelViewAllClick}>
          <Box align="center" className={styles.viewAll}>
            <AText breed="BU" size="m">
              {t(viewAllText)}
            </AText>
            <Icon
              size="s"
              name="icons/general/right_s"
              className={styles.icon}
            />
          </Box>
        </Box>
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
            {...(!isLeftArrowHidden && { onClick: onClickArrowLeft })}
          />
          <Icon
            size="s"
            name="icons/general/right_s"
            className={clsx([
              styles.arrowIcon,
              isRightArrowHidden && styles.arrowIconOpacity
            ])}
            {...(!isRightArrowHidden && { onClick: onClickArrowRight })}
          />
        </Box>
      )}
    </Box>
  );
};
