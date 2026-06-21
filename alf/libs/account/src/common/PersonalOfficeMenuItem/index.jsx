import { useCallback } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { FORM_FACTORS_MAP } from '@namespace/device';
import { LocalizedNavLink, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useStatuses } from '../../hooks';
import getCurrentPath from '../../utils/getCurrentPath';
import IconLinkList from '../IconLinkList';

import styles from './index.module.css';

const uiProps = {
  desktop: {
    iconSize: 's',
    titleSize: 'm',
    countBreed: 'R',
    titleBreed: 'BU',
    iconColor: null,
    countSize: 'xs'
  },
  mobile: {
    iconSize: 'l',
    titleSize: 's',
    countBreed: 'BU',
    titleBreed: 'BU',
    iconColor: null,
    countSize: 'xs'
  }
};

const PersonalOfficeMenuItem = ({
  iconName,
  title,
  titleOrigin,
  count,
  items = [],
  component = LocalizedNavLink,
  link,
  // todo: mb rewrite
  intent = FORM_FACTORS_MAP.DESKTOP,
  classNames = {},
  handleExpand = () => {},
  isExpanded,
  place,
  uiMenuItemProps = uiProps,
  iconProps = {},
  ...rest
}) => {
  const { iconSize, titleSize, countBreed, titleBreed, countSize } =
    uiMenuItemProps[intent];
  const { isNotVerified, isNeedSetupLimits } = useStatuses();
  const { pathname } = useLocation();
  const logAmplitude = useLogAmplitude();
  const {
    profilePage,
    deposit,
    cyberSport,
    gameLauncher,
    gamePreview,
    casinoLobby,
    pinnacle
  } = useGeneralRoutes();
  const currentPagePath = getCurrentPath(pathname);
  const currentLinkPath = getCurrentPath(link);
  const {
    menuItemClassName = '',
    menuItemActiveClassName = '',
    wrapperClassNameItem = '',
    itemMenuCount = '',
    menuTitleClassName = ''
  } = classNames;
  const itemLink = link
    ? {
        component,
        to: link,
        activeClassName: styles.active,
        ...(titleOrigin === 'pro' && { target: '_self' })
      }
    : {};

  const toggleMenuItem = useCallback(
    (e) => {
      if (!link) {
        e.stopPropagation();
        handleExpand();
      }

      if (
        isNotVerified &&
        link === profilePage &&
        pathname !== `${profilePage}/`
      ) {
        logAmplitude({
          actionName: LOG_ACTIONS.VERIFICATION_OPEN,
          attributes: { verification_type: 'menu' }
        });
      }

      if (link === deposit && pathname !== `${deposit}/`) {
        logAmplitude({
          actionName: LOG_ACTIONS.DEPOSIT_BUTTON_CLICK,
          attributes: {
            entry_point: 'menu',
            verified: !isNotVerified,
            deposit_limits_set: !isNeedSetupLimits
          },
          isMatchPath: true,
          additionalRoutes: {
            profile: profilePage,
            cybersport: cyberSport,
            games: [gameLauncher, gamePreview, casinoLobby, pinnacle]
          }
        });
      }
    },
    [
      handleExpand,
      isNeedSetupLimits,
      isNotVerified,
      logAmplitude,
      pathname,
      link
    ]
  );

  const isActive =
    (currentLinkPath === currentPagePath && currentLinkPath !== '/') ||
    isExpanded;

  return (
    <Box
      direction="column"
      className={clsx(styles.wrapper, wrapperClassNameItem)}
      data-role={`${place}-${titleOrigin}`}
    >
      <Box
        data-role={`user-menu-item-${titleOrigin}-toggle`}
        align="center"
        className={clsx(
          styles.general,
          styles[intent],
          isActive && styles.active,
          isActive && menuItemActiveClassName,
          menuItemClassName
        )}
        onClick={toggleMenuItem}
        {...rest}
        {...itemLink}
      >
        {iconName && (
          <Icon
            size={iconSize}
            name={iconName}
            className={styles.icon}
            {...iconProps}
          />
        )}
        <AText
          breed={titleBreed}
          size={titleSize}
          className={clsx([styles.title, menuTitleClassName])}
        >
          {title}
        </AText>
        {Boolean(count) && (
          <Box
            data-role={`user-menu-item-${titleOrigin}-counter`}
            align="center"
            justify="center"
            className={clsx([styles.count, itemMenuCount])}
          >
            <AText
              data-role={`user-menu-item-${titleOrigin}-count`}
              breed={countBreed}
              size={countSize}
              overflow="ellipsis"
              color="po_txt_color_5"
            >
              {count}
            </AText>
          </Box>
        )}
      </Box>
      {isExpanded && <IconLinkList items={items} />}
    </Box>
  );
};

PersonalOfficeMenuItem.propTypes = {
  iconName: PropTypes.string,
  title: PropTypes.string,
  count: PropTypes.number,
  items: PropTypes.array,
  component: PropTypes.func,
  link: PropTypes.string,
  iconProps: PropTypes.shape({
    fill: PropTypes.string
  }),
  classNames: PropTypes.shape({
    menuItemClassName: PropTypes.string,
    menuItemActiveClassName: PropTypes.string,
    itemMenuCount: PropTypes.string
  }),

  uiMenuItemProps: PropTypes.shape({
    desktop: PropTypes.shape({
      iconSize: PropTypes.string,
      titleSize: PropTypes.string,
      countBreed: PropTypes.string,
      titleBreed: PropTypes.string,
      iconColor: PropTypes.string,
      countSize: PropTypes.string
    }),
    mobile: PropTypes.shape({
      iconSize: PropTypes.string,
      titleSize: PropTypes.string,
      countBreed: PropTypes.string,
      titleBreed: PropTypes.string,
      iconColor: PropTypes.string,
      countSize: PropTypes.string
    })
  }),

  intent: PropTypes.string,
  place: PropTypes.string
};

export default PersonalOfficeMenuItem;
