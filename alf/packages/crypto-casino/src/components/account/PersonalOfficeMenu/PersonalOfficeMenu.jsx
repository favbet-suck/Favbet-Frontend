import { useCallback, useEffect, useMemo } from 'react';
import { matchPath, useLocation } from 'react-router';
import { Box } from '@alf/uikit';
import PersonalOfficeMenuItem from '@namespace/account/src/common/PersonalOfficeMenuItem';
import { useGetMenuItems } from '@namespace/account/src/hooks';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES,
  useGetBonusesCounters,
  WagerBonuses
} from '@namespace/bonuses';
import {
  useConfig,
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { removeLangFromPathname } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useLogout } from '@namespace/user';
import { useAfterRegistrationPopup } from '../../AfterRegistrationPopup/hooks/useAfterRegistrationPopup';
import { UserMenuBalance } from '../../UserMenuBalance';

import styles from './index.module.css';

const handleLogOutSuccess = (userId) =>
  logAction(LOG_ACTIONS.LOGOUT, { userId });

const PersonalOfficeMenu = ({ id }) => {
  const { config } = useConfig(id);
  const { showIcons = true } = config;
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { bonusesV2All, lobby } = useGeneralRoutes();
  const { pathname } = useLocation();
  const {
    isShouldBeVisible: isAfterRegistrationPopupVisible,
    onCloseHandler: onAfterRegistrationPopupCloseHandler
  } = useAfterRegistrationPopup();

  const { t } = useI18n();

  const filteredUserMenu = useGetMenuItems(showIcons);

  const { logout } = useLogout(handleLogOutSuccess, lobby);

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.RISK_FREE,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const handleLogOut = useCallback(() => {
    if (isAfterRegistrationPopupVisible) {
      onAfterRegistrationPopupCloseHandler();
    }

    logout();
  }, [
    isAfterRegistrationPopupVisible,
    onAfterRegistrationPopupCloseHandler,
    logout
  ]);

  const isBonusesSectionPage = matchPath(
    { path: bonusesV2All },
    removeLangFromPathname(pathname)
  );

  useEffect(() => {
    // no need to fetch on bonuses section page. It's already fetched in BonusesV2Section
    if (!isBonusesSectionPage) {
      fetchCounters();
    }
  }, []);

  const userMenuItems = useMemo(
    () => [
      ...filteredUserMenu,
      {
        title: t('personalOffice.menu.footer.logOut'),
        iconName: 'icons/user_menu/exit',
        handleExpand: handleLogOut
      }
    ],
    [filteredUserMenu, handleLogOut, t]
  );

  return (
    <Box
      direction="column"
      data-role="personal-office-menu-wrapper"
      className={styles.general}
      justify="between"
    >
      <Box direction="column">
        <Box
          data-role="personal-office-menu-balance-block"
          direction="column"
          align="start"
          justify="center"
          className={styles.userMenuBalanceWrapper}
          bottom="xs"
        >
          <UserMenuBalance />
          <WagerBonuses // @TODO here with profile menu keep the same
            isNeedLoad={!isBonusesSectionPage}
            isUseCurrencyFromBonus={true}
            classNames={{
              containerClassName: styles.containerClassName
            }}
            wagerBonusClassNames={{
              bonusName: styles.bonusName,
              wagerPercentage: styles.wagerPercentage,
              wagerOptions: styles.wagerOptions,
              wagerDescriptionWrapper: styles.wagerDescriptionWrapper
            }}
            progressBarClassNames={{
              progressBarContainerClassName:
                styles.progressBarContainerClassName
            }}
            wagerBonusProps={{
              progressBarProgressColor: 'accent_color_2',
              progressBarContainerColor: 'po_line_1',
              currencyToSymbol: false,
              formatTitle: true
            }}
          />
        </Box>
        <Box direction="column">
          {userMenuItems.map((menuItem) => (
            <Box key={menuItem.title} bottom="s">
              <PersonalOfficeMenuItem
                place="personal-office-menu-item"
                classNames={{
                  menuItemActiveClassName: styles.menuItemActiveClassName,
                  menuItemClassName: styles.menuItemClassName,
                  itemMenuCount: styles.itemMenuCount,
                  menuTitleClassName: styles.menuTitleClassName,
                  wrapperClassNameItem: styles.wrapperClassNameItem,
                  iconMenuItemActiveClassName:
                    styles.iconMenuItemActiveClassName,
                  iconMenuItemActiveClassNameHover:
                    styles.iconMenuItemActiveClassNameHover
                }}
                uiMenuItemProps={{
                  desktop: {
                    iconSize: 'l',
                    titleSize: 'm',
                    countBreed: 'R',
                    titleBreed: '',
                    iconColor: 'po_menutxt_color_1',
                    countSize: 's'
                  },
                  mobile: {
                    iconSize: 'l',
                    titleSize: 's',
                    countBreed: 'BU',
                    titleBreed: '',
                    iconColor: 'po_menutxt_color_1',
                    countSize: 's'
                  }
                }}
                {...menuItem}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default PersonalOfficeMenu;
