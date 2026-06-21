import { Location, PathMatch } from 'react-router';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { LocalizedNavLink } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGetImage } from '@namespace/themes';

import styles from './index.module.css';

type NavMenuItemProps = {
  title?: string;
  link?: string;
  tag?: string;
  tagId?: string;
  logoUrl?: string;
  iconName?: string;
  useBackground?: boolean;
  useAnimation?: boolean;
  className?: string;
  tagColor?: string;
  tagAnimatedBackground?: boolean;
  isActive?: (match: PathMatch<string> | null, location: Location) => boolean;
  linkClass?: string;
  activeLinkClass?: string;
  handleClick?: () => void;
  showAnimation?: boolean;
};

export const NavMenuItem = ({
  title = '',
  link = '',
  tag,
  tagId,
  tagAnimatedBackground,
  logoUrl,
  iconName = '',
  useBackground = false,
  useAnimation = false,
  className = '',
  tagColor,
  isActive,
  linkClass,
  activeLinkClass,
  handleClick,
  showAnimation
}: NavMenuItemProps) => {
  const { navigationTagIdToIconPath } = useOtherSettings();
  const logoInfo = tagId ? navigationTagIdToIconPath?.[tagId] : undefined;
  const {
    logoLightModeDefault = '',
    logoLightModeActive = '',
    logoDarkModeDefault = '',
    logoDarkModeActive = ''
  } = logoInfo ?? {};

  const isNavTitleWithIcon =
    logoLightModeDefault &&
    logoLightModeActive &&
    logoDarkModeDefault &&
    logoDarkModeActive;

  const getImg = useGetImage();

  return (
    <Box
      className={clsx([className, styles.linkContainer])}
      data-role={`nav-item ${link}`}
    >
      <LocalizedNavLink
        isActive={isActive}
        to={link}
        className={clsx([
          styles.link,
          linkClass,
          useAnimation && styles.animationButtonBorder,
          useBackground && styles.backgroundButton
        ])}
        activeClassName={clsx([
          useBackground ? styles.activeNewButton : styles.active,
          activeLinkClass
        ])}
        onClick={handleClick}
        data-role={`nav-link${isActive ? '-active' : ''}`}
      >
        {showAnimation && useAnimation && (
          <>
            <span className={styles.topLine} />
            <span className={styles.rightLine} />
            <span className={styles.bottomLine} />
            <span className={styles.leftLine} />
          </>
        )}
        {tag && !logoInfo && (
          <Box
            className={clsx(
              styles.headerTag,
              tagAnimatedBackground && styles.animatedTag
            )}
            style={{ backgroundColor: tagColor }}
          >
            <AText
              breed="BU"
              size="2xs"
              color={tagAnimatedBackground ? 'tag_txt_12' : 'txt_color_4'}
            >
              {tag}
            </AText>
          </Box>
        )}
        {logoUrl ? (
          <Box className={styles.imgWrapper}>
            <img className={styles.imgIcon} src={logoUrl} alt="logo" />
          </Box>
        ) : (
          <Box align="center">
            {isNavTitleWithIcon && (
              <Box margin="0 xs 0 0 ">
                <img
                  src={getImg(logoLightModeDefault, logoDarkModeDefault)}
                  alt=""
                  className={styles.defaultIcon}
                />
                <img
                  src={getImg(logoLightModeActive, logoDarkModeActive)}
                  alt=""
                  className={styles.activeIcon}
                />
              </Box>
            )}
            {iconName && (
              <Icon className={styles.titleIcon} size="s" name={iconName} />
            )}
            <AText
              breed="B"
              size="l"
              className={clsx(styles.title, styles.decorationText)}
            >
              {title}
            </AText>
          </Box>
        )}
      </LocalizedNavLink>
    </Box>
  );
};
