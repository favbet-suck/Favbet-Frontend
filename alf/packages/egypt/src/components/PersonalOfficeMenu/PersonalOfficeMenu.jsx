import { useMemo } from 'react';
import { Box } from '@alf/uikit';
import PersonalOfficeMenuItem from '@namespace/account/src/common/PersonalOfficeMenuItem';
import { useGetMenuItems } from '@namespace/account/src/hooks';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { WagerBonuses } from '@namespace/bonuses';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useLogout } from '@namespace/user';
import { UserMenuBalance } from '../UserMenuBalance';

import styles from './index.module.css';

const handleLogOutSuccess = (id) =>
  logAction(LOG_ACTIONS.LOGOUT, { userId: id });

const PersonalOfficeMenu = ({ id }) => {
  const { config } = useConfig(id);
  const { showIcons = true } = config;

  const { t } = useI18n();

  const filteredUserMenu = useGetMenuItems(showIcons);
  const { lobby } = useGeneralRoutes();
  const { logout } = useLogout(handleLogOutSuccess, lobby);

  const handleLogOut = () => logout();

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
            isNeedLoad={false}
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
              currencyToSymbol: false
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
