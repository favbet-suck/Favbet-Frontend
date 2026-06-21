import { useEffect } from 'react';
import { matchPath, useLocation } from 'react-router';
import { Box, Button } from '@alf/uikit';
import PersonalOfficeMenuItem from '@namespace/account/src/common/PersonalOfficeMenuItem';
import { useGetMenuItems } from '@namespace/account/src/hooks';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES,
  useGetBonusesCounters
} from '@namespace/bonuses';
import {
  useConfig,
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { removeLangFromPathname } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useLogout } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { UserMenuBalance } from '../UserMenuBalance';
import { UserMenuId } from '../UserMenuId';

import styles from './index.module.css';

const handleLogOutSuccess = (id: string) =>
  logAction(LOG_ACTIONS.LOGOUT, { userId: id });

const PersonalOfficeMenu = ({ id }: { id: string }) => {
  const { config } = useConfig(id);
  const { showBalance = false, showIcons = true } = config;
  const { bonusesV2All, home } = useGeneralRoutes();
  const { pathname } = useLocation();
  const { isPreWagerBonusesEnabled = false, isUseBffForBonuses = false } =
    useOtherSettings();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { t } = useI18n();
  const isVipUser = useUserStore('isVipUser');
  const filteredUserMenu = useGetMenuItems(showIcons);

  const { logout } = useLogout(handleLogOutSuccess, home);

  const countersTypes = isUseBffForBonuses
    ? [OTHER_BONUS_TYPES.ALL_TYPES_BONUSES]
    : [
        ACCOUNTING_BONUS_TYPES.ALL,
        ACCOUNTING_BONUS_TYPES.RISK_FREE,
        ACCOUNTING_BONUS_TYPES.REAL_MONEY,
        ACCOUNTING_BONUS_TYPES.FREE_SPIN,
        ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
        ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
      ];

  const fetchCounters = useGetBonusesCounters(countersTypes);

  const handleLogOut = () => logout();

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

  return (
    <Box
      direction="column"
      data-role="personal-office-menu-wrapper"
      className={styles.general}
    >
      <Box direction="column">
        <Box
          className={styles.userMenuTopContentWrapper}
          data-role="personal-office-menu-balance-block"
          direction="column"
          gap="m"
          padding="m"
        >
          <UserMenuId fontSize={isVipUser ? 'm' : 'l'} />
          {showBalance && <UserMenuBalance />}
        </Box>
        <Box direction="column" gap="s" top="xs">
          {filteredUserMenu.map((menuItem) => (
            <Box key={menuItem.title}>
              <PersonalOfficeMenuItem
                place="personal-office-menu-item"
                classNames={{
                  menuItemActiveClassName: styles.menuItemActiveClassName,
                  menuItemClassName: styles.menuItemClassName,
                  itemMenuCount: styles.itemMenuCount,
                  menuTitleClassName: styles.menuTitleClassName,
                  wrapperClassNameItem: styles.wrapperClassNameItem
                }}
                uiMenuItemProps={{
                  desktop: {
                    iconSize: 'l',
                    titleSize: 'm',
                    countBreed: 'R',
                    // @ts-expect-error will be fixed when PersonalOfficeMenuItem moved to ts
                    iconColor: 'po_menutxt_color_2',
                    countSize: 's'
                  },
                  mobile: {
                    iconSize: 'l',
                    titleSize: 's',
                    countBreed: 'BU',
                    // @ts-expect-error will be fixed when PersonalOfficeMenuItem moved to ts
                    iconColor: 'po_menutxt_color_2',
                    countSize: 's'
                  }
                }}
                {...menuItem}
              />
            </Box>
          ))}
        </Box>
      </Box>
      <Box top="s" bottom="s">
        <Button
          className={styles.logoutButton}
          intent="quaternary"
          size="l"
          customIconSize="l"
          actionType="color3"
          onClick={handleLogOut}
          data-role="personal-office-menu-item-logout"
          iconLeft={
            <Icon
              name="icons/user_menu/exit_ic"
              className={styles.logoutIcon}
              size="l"
            />
          }
        >
          {t('personalOffice.menu.footer.logOut')}
        </Button>
      </Box>
    </Box>
  );
};

export default PersonalOfficeMenu;
