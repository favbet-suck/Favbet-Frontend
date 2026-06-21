import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { Box } from '@alf/uikit';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES,
  useGetBonusesCounters
} from '@namespace/bonuses';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { useIsNavMenuVisible, useUserSettings } from '@namespace/common';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import { useShowQuickDeposit } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { USER_BLOCK_NAME_TYPES } from '../../constants';
import { UserMenu as BaseUserMenu } from './components/UserMenu';
import { UserTrigger } from './components/UserTrigger';

import styles from './index.module.css';

type Props = {
  id: string;
};

type ComponentConfig = {
  nameType?: (typeof USER_BLOCK_NAME_TYPES)[keyof typeof USER_BLOCK_NAME_TYPES];
  showBalance?: boolean;
  showDepositButton?: boolean;
  customDepositPath?: string;
  showQuickDepositButton?: boolean;
  showSupportLink?: boolean;
  showUsername?: boolean;
  showIcons?: boolean;
  snippetIdPromotionLink?: string;
  isTitlePrimary?: boolean;
};

export const User = ({ id }: Props) => {
  const { pathname } = useLocation();
  const [settings] = useContext<
    [
      {
        components?: Record<string, { config: ComponentConfig }>;
      }
    ]
  >(SiteSettingsContext);
  const { components = {} } = settings;
  const { isShowFullNameInUserMenu = true } = useUserSettings();
  const {
    showLogOnTimer = false,
    isPreWagerBonusesEnabled = false,
    isScrollableUserMenu = false
  } = useOtherSettings();
  const navMenuVisible = useIsNavMenuVisible();
  const { config = {} } = components[id] || {};
  const {
    nameType = USER_BLOCK_NAME_TYPES.FULL_NAME as (typeof USER_BLOCK_NAME_TYPES)[keyof typeof USER_BLOCK_NAME_TYPES],
    showBalance = false,
    showDepositButton = false,
    customDepositPath = '',
    showQuickDepositButton = false,
    showUsername = false,
    showIcons = true,
    snippetIdPromotionLink = '',
    isTitlePrimary = true
  } = config;
  const {
    firstName = '',
    lastName = '',
    login = '',
    isVipUser = false
  } = useUserStore(['firstName', 'lastName', 'login', 'isVipUser']);
  const { isNotVerified, isNeedSetupLimits } = useStatuses();
  const [isOpen, setIsOpen] = useState(false);
  const userButtonRef = useRef<HTMLDivElement>(null);
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const {
    casinoBonusList,
    riskFreeBonusList,
    fundsBonusList,
    allTypesBonusesList,
    promosBonusesActive
  } = useGeneralRoutes();
  const isShowBurgerMenu = !navMenuVisible;
  const { push } = useHistory();
  const {
    wallets,
    cyberSport,
    profilePage,
    gameLauncher,
    gamePreview,
    casinoLobby,
    pinnacle
  } = useGeneralRoutes();
  const { isShowQuickDeposit, toggleQuickDeposit } = useShowQuickDeposit();
  const isShowVipIcon = isVipUser && isShowBurgerMenu;
  const logAmplitude = useLogAmplitude();

  const onToggle = useCallback(() => {
    logAction(LOG_ACTIONS.MY_ACCOUNT_HEADER_CLICK);

    if (isShowBurgerMenu) {
      return setIsOpen((prev) => !prev);
    }

    if (isShowQuickDeposit) {
      return toggleQuickDeposit();
    }

    logAmplitude({
      actionName: LOG_ACTIONS.DEPOSIT_BUTTON_CLICK,
      attributes: {
        entry_point: 'header',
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

    return push(wallets);
  }, [
    isOpen,
    isShowBurgerMenu,
    isShowQuickDeposit,
    logAmplitude,
    push,
    toggleQuickDeposit,
    wallets
  ]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const name: string = useMemo(() => {
    switch (nameType) {
      case USER_BLOCK_NAME_TYPES.LOGIN:
        return login;
      case USER_BLOCK_NAME_TYPES.FULL_NAME:
        return `${firstName} ${lastName}`;
      default:
        return '';
    }
  }, [nameType, firstName, lastName, login]);

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const bonusRoutesMap = useMemo(
    () =>
      [
        casinoBonusList,
        riskFreeBonusList,
        fundsBonusList,
        allTypesBonusesList,
        promosBonusesActive
      ].map((route) => `${route}/`),
    [
      casinoBonusList,
      riskFreeBonusList,
      fundsBonusList,
      allTypesBonusesList,
      promosBonusesActive
    ]
  );

  useEffect(() => {
    if (!bonusRoutesMap.includes(pathname)) {
      fetchCounters();
    }
  }, []);

  const { UserPopoverTrigger = UserTrigger, UserMenu = BaseUserMenu } =
    useThemeComponents();

  return (
    <Box
      data-role="c-user"
      align="center"
      className={styles.userWrapper}
      onClick={onToggle}
      ref={userButtonRef}
    >
      <UserPopoverTrigger
        name={name}
        isShowVipIcon={isShowVipIcon}
        isOpen={isOpen}
      />
      {isShowBurgerMenu && (
        <UserMenu
          snippetIdPromotionLink={snippetIdPromotionLink}
          isOpen={isOpen}
          showDepositButton={showDepositButton}
          customDepositPath={customDepositPath}
          showQuickDepositButton={showQuickDepositButton}
          showIcons={showIcons}
          showUsername={showUsername}
          isShowFullNameInUserMenu={isShowFullNameInUserMenu}
          showLogOnTimer={showLogOnTimer}
          showBalance={showBalance}
          isTitlePrimary={isTitlePrimary}
          isScrollableUserMenu={isScrollableUserMenu}
          showDropdownIcon={false}
        />
      )}
    </Box>
  );
};
