import {
  memo,
  ReactElement,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react';
import { createPortal } from 'react-dom';
import { Box } from '@alf/uikit';
import {
  PageContext,
  useCookieManagementEnabled,
  useMobileNavMenuSettings
} from '@namespace/cms';
import { useCookieManagementStore } from '@namespace/cookie-management';
import { useDeviceStore } from '@namespace/device';
import {
  MOBILE_MENU_TYPES,
  useIsMounted,
  usePrevious
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { ANIMATION_DELAY } from './constants';
import Menu from './Menu';

import styles from './index.module.css';

type AnimationState = '' | 'Start' | 'Finish';

type BurgerMenuProps = {
  id: string;
  isOpen?: boolean;
  setIsOpen?: (isOpen: boolean) => void;
};

const BurgerMenu = ({
  id,
  isOpen,
  setIsOpen
}: BurgerMenuProps): ReactElement | null => {
  const { pathname } = useLocation();
  const { isMobile } = useDeviceStore();
  const { page } = useContext<{
    page: { pageConfig: { headerColorScheme: string } };
  }>(PageContext);
  const { pageConfig } = page;
  const { headerColorScheme } = pageConfig || {};
  const headerSecondary = headerColorScheme === 'secondary';
  const prevIsOpen = usePrevious(isOpen);
  const [animationState, setAnimationState] = useState<AnimationState>('');
  const cookieManagementEnabled = useCookieManagementEnabled();
  const { cookieManagementType } = useCookieManagementStore();
  const mobileNavigation = useMobileNavMenuSettings();
  const { mobileMenu = MOBILE_MENU_TYPES.BURGER } = mobileNavigation;
  const isShowBurgerMenu = mobileMenu === MOBILE_MENU_TYPES.BURGER;
  const isMounted = useIsMounted();

  useEffect(() => {
    if (cookieManagementEnabled ? cookieManagementType : true) {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else if (prevIsOpen) {
        document.body.style.overflow = 'unset';
      }
    }
  }, [isOpen, prevIsOpen]);

  const setOpen = useCallback(
    (openFlag: boolean) => {
      if (animationState !== '') {
        return;
      }

      if (openFlag && setIsOpen) {
        setIsOpen(openFlag);
        setAnimationState('Start');
      } else {
        setAnimationState('Finish');
      }

      setTimeout(
        () =>
          openFlag ? setAnimationState('Finish') : setAnimationState('Start'),
        0
      );

      setTimeout(() => {
        setAnimationState('');
        if (!openFlag && setIsOpen) {
          setIsOpen(openFlag);
        }
      }, ANIMATION_DELAY);
    },
    [animationState, setIsOpen]
  );

  const [isHandleOpen, setIsHandleOpen] = useState<boolean>(isOpen || false);

  // A hack for onboarding. Handle is used to open burger programmatically without animation. Also, track programmatic open state and sync real open state with it to make sure burger is open from any initial state (as onboarding doesn't know what current state each trigger has).
  const onBurgerHandleClick = () => {
    if (setIsOpen) {
      setIsOpen(!isHandleOpen);
    }
    setIsHandleOpen((prevOpen: boolean) => !prevOpen);
  };

  const bodyClass = styles[`body${animationState}`];
  const overlay = styles[`overlay${animationState}`];
  const container = styles[`container${animationState}`];

  const clearBodyClass = useCallback(() => {
    const rootEl = document.querySelector('#root');

    if (!rootEl) {
      return;
    }

    rootEl.classList.remove(
      styles.body,
      styles.bodyStart,
      styles.bodyFinish,
      styles.bodyMobile
    );
  }, []);

  const prevPathName = usePrevious(pathname);

  useEffect(() => {
    if (pathname !== prevPathName) {
      setOpen(false);
    }

    return clearBodyClass;
  }, [clearBodyClass, pathname, prevPathName, setOpen]);

  useEffect(() => {
    clearBodyClass();

    if (isOpen) {
      const rootEl = document.querySelector('#root');

      if (rootEl) {
        rootEl.classList.add(bodyClass);

        if (isMobile) {
          rootEl.classList.add(styles.bodyMobile);
        }
      }
    }
  }, [isOpen, bodyClass, isMobile, clearBodyClass]);

  if (!isShowBurgerMenu) {
    return null;
  }

  return (
    <>
      <Box
        data-role="burger-menu-icon"
        className={styles.burger}
        onClick={() => setOpen(true)}
      >
        <Icon
          size="xl"
          name="icons/nav_menu/menu"
          color={`header_accent_color_${headerSecondary ? '2' : '1'}`}
        />
      </Box>
      <span data-role="burger-menu-handle" onClick={onBurgerHandleClick} />
      <Box
        className={isOpen ? overlay : styles.hidden}
        onClick={() => setOpen(false)}
      />
      {isMounted &&
        createPortal(
          <Menu
            id={id}
            isOpen={isOpen}
            container={container}
            setOpen={setOpen}
            setIsOpen={setIsOpen}
          />,
          document.body
        )}
    </>
  );
};

export default memo(BurgerMenu);
