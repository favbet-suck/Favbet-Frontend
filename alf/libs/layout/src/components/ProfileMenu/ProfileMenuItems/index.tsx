import { type ComponentType, useEffect } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES,
  useGetBonusesCounters
} from '@namespace/bonuses';
import {
  useGetInHouseJackpotSettings,
  useMobileNavMenuSettings,
  useOtherSettings
} from '@namespace/cms';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useIsLoggedIn } from '@namespace/user/src/store';
import ProfileMenuItem from '../../../common/ProfileMenuItem';
import {
  BottomPopupItem,
  ProfileMenuItemItem,
  ProfileMenuItemProps
} from '../../../common/ProfileMenuItem/types';
import { MOBILE_MENU_TILES_TYPE } from '../../../constants';

import styles from './index.module.css';

type ProfileMenuItemsProps = {
  onClick: (bottomPopupItems: BottomPopupItem[]) => void;
  CustomProfileMenuItem?: ComponentType<ProfileMenuItemProps>;
  className?: string;
  twoItemContainerClassName?: string;
};

const ProfileMenuItems = ({
  onClick,
  CustomProfileMenuItem,
  className = '',
  twoItemContainerClassName = ''
}: ProfileMenuItemsProps) => {
  const mobileNavigation = useMobileNavMenuSettings();
  const { mobileUserMenu = [] }: { mobileUserMenu?: ProfileMenuItemItem[] } =
    mobileNavigation;
  const isLoggedIn = useIsLoggedIn();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.RISK_FREE,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  useEffect(() => {
    fetchCounters();
  }, []);

  const FinalProfileMenuItem: ComponentType<ProfileMenuItemProps> =
    CustomProfileMenuItem || ProfileMenuItem;

  const filteredSegments = useUserSegmentsIncludes();

  const segmentedMobileUserMenu: ProfileMenuItemItem[] = mobileUserMenu.filter(
    ({ userSegments }: ProfileMenuItemItem) => filteredSegments(userSegments)
  );

  return (
    <Box
      className={clsx(
        styles.container,
        !isLoggedIn && styles.guest,
        className,
        segmentedMobileUserMenu.length === 1 && styles.soloItemContainer,
        segmentedMobileUserMenu.length === 2 && twoItemContainerClassName
      )}
    >
      {segmentedMobileUserMenu.map((item: ProfileMenuItemItem) => (
        <FinalProfileMenuItem
          data-role={`profile-menu-item-${item?.title?.split('.')?.pop()}`}
          item={item}
          key={item.title}
          menuType={MOBILE_MENU_TILES_TYPE.PROFILE_MENU}
          onClick={onClick}
          classNames={{ containerClassName: styles.soloItem }}
        />
      ))}
    </Box>
  );
};

export default ProfileMenuItems;
