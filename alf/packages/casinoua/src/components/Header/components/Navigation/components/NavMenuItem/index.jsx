import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LocalizedNavLink } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { TournamentsLiveTag } from '../../../../../../common/TournamentsLiveTag';
import {
  HEADER_LOGO_MAP,
  HEADER_LOGO_TYPE,
  TOURNAMENTS_LIVE_TAG_ID
} from '../../../../../../constants';

import styles from './index.module.css';

const Item = ({
  title = '',
  link = '',
  className = '',
  isActive,
  linkClass,
  activeLinkClass,
  handleClick,
  useAnimation,
  useBackground,
  tagId,
  tag,
  tagColor,
  isDropdownView = false
}) => {
  const logoInfo = HEADER_LOGO_MAP[tagId] || {};
  const { type: logoType, defaultLogo, activeLogo } = logoInfo;

  return (
    <Box
      className={clsx([
        className,
        styles.linkContainer,
        isDropdownView && styles.dropdownContainer
      ])}
      data-role={`nav-item ${link}`}
    >
      <LocalizedNavLink
        isActive={isActive}
        to={link}
        className={clsx([
          styles.link,
          linkClass,
          useAnimation && styles.animationButtonBorder
        ])}
        activeClassName={clsx([
          useBackground ? styles.activeNewButton : styles.active,
          activeLinkClass
        ])}
        onClick={handleClick}
      >
        {!isEmpty(logoInfo) && (
          <Box
            className={clsx([
              styles.iconContainer,
              isDropdownView && styles.iconDropdownContainer
            ])}
          >
            {logoType === HEADER_LOGO_TYPE.IMAGE ? (
              <img src={defaultLogo} alt="" className={styles.defaultIcon} />
            ) : (
              <Icon
                name={defaultLogo}
                size="s"
                className={styles.defaultIcon}
                {...(tagColor !== 'none' ? { color: tagColor } : {})}
              />
            )}
            {logoType === HEADER_LOGO_TYPE.IMAGE ? (
              <img src={activeLogo} alt="" className={styles.activeIcon} />
            ) : (
              <Icon
                name={activeLogo}
                size="s"
                className={styles.activeIcon}
                {...(tagColor !== 'none' ? { color: tagColor } : {})}
              />
            )}
          </Box>
        )}
        <Box padding="xs 0">
          {!isDropdownView && (
            <>
              <img
                src="/images/header/nav_item_bg.svg"
                className={styles.activeBg}
                alt=""
              />
              <img
                src="/images/header/nav_item_underline.svg"
                alt=""
                className={styles.activeUnderline}
              />
            </>
          )}
          <Box align="center">
            <AText breed="B" size="m" className={styles.title}>
              {title}
            </AText>
          </Box>
        </Box>
        {tagId === TOURNAMENTS_LIVE_TAG_ID && (
          <Box margin="0 0 0 xs">
            <TournamentsLiveTag title={tag} />
          </Box>
        )}
      </LocalizedNavLink>
    </Box>
  );
};

export default Item;
