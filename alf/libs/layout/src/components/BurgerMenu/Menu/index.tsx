import { useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { CASINO_TYPE, CasinoCommonBurgerMenu } from '@namespace/games';
import { getRootPath } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import {
  CyberSportBurger,
  LiveSportsMenuBurger,
  PreMatchSportsBurger,
  VirtualSportBurger
} from '@namespace/sports';
import {
  CASINO,
  CASINO_LIVE,
  CYBERSPORT,
  INSTANT_GAMES,
  LIVE,
  SPORTS,
  VIRTUALS
} from '../constants';
import { BurgerMenuContext } from '../context';
import Slider from '../Slider';
import { filterMenuItems } from '../utils';

import styles from './index.module.css';

type MenuItem = {
  link: string;
  isLink: boolean;
  tag: string;
  logoUrl: string;
  title: string;
  forceActive: boolean;
  userSegments: string[];
  searchLink?: string;
};

type MenuItems = Record<string, MenuItem>;

const Menu = ({
  id,
  isOpen,
  container,
  setOpen,
  setIsOpen
}: {
  id: string;
  isOpen?: boolean;
  container: string;
  setOpen: (isOpen: boolean) => void;
  setIsOpen?: (isOpen: boolean) => void;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    config
  }: { config: { mainMenuItems: MenuItems; initialActiveTab: string } } =
    useConfig(id);
  const { mainMenuItems = {}, initialActiveTab = SPORTS } = config || {};
  const { pathname } = useLocation();
  const rootPath = getRootPath(pathname);
  const { push } = useHistory();
  const [{ activeTab = initialActiveTab }, { SET_ACTIVE_TAB }] =
    useContext(BurgerMenuContext);

  const filterSegments = useUserSegmentsIncludes();

  const segmentedItems: MenuItems = useMemo(
    () => filterMenuItems(mainMenuItems, filterSegments),
    [mainMenuItems, filterSegments]
  );

  const changeActiveTab = useCallback(
    (item: string) => {
      const { isLink } = segmentedItems[item] || {};

      if (!isLink || item === VIRTUALS) {
        SET_ACTIVE_TAB({ activeTab: item });
      } else {
        SET_ACTIVE_TAB({ activeTab: initialActiveTab });
      }
    },
    [segmentedItems, initialActiveTab, SET_ACTIVE_TAB]
  );

  const onSearchClicked = useCallback(() => {
    const searchPageUrl = segmentedItems[SPORTS].searchLink;

    if (searchPageUrl) {
      if (setIsOpen) {
        setIsOpen(false);
      }
      push(searchPageUrl);
    }
  }, [push, segmentedItems, setIsOpen]);

  const setActiveMainMenuTab = useCallback(() => {
    if (!isEmpty(segmentedItems)) {
      const item = Object.keys(segmentedItems).find((i: string) => {
        const { link, isLink } = segmentedItems[i] || {};

        return !isLink && link && rootPath === link;
      });

      if (item) {
        SET_ACTIVE_TAB({ activeTab: item });
      } else {
        SET_ACTIVE_TAB({ activeTab: initialActiveTab });
      }
    }
  }, [rootPath, segmentedItems, SET_ACTIVE_TAB, initialActiveTab]);

  useEffect(() => {
    if (isOpen) {
      setActiveMainMenuTab();
    }
  }, [isOpen, setActiveMainMenuTab]);

  return (
    <Box
      ref={containerRef}
      direction="column"
      className={isOpen ? container : styles.hidden}
      data-role="burger-menu-inner"
    >
      <Slider
        id={id}
        activeTab={activeTab}
        changeActiveTab={changeActiveTab}
        segmentedItems={segmentedItems}
      />
      {activeTab === LIVE && (
        <LiveSportsMenuBurger
          config={segmentedItems[LIVE]}
          onSearchClicked={onSearchClicked}
          onClick={() => setOpen(false)}
        />
      )}
      {activeTab === SPORTS && (
        <PreMatchSportsBurger
          config={segmentedItems[SPORTS]}
          onSearchClicked={onSearchClicked}
          onClick={() => setOpen(false)}
        />
      )}
      {activeTab === CYBERSPORT && (
        <CyberSportBurger
          config={segmentedItems[CYBERSPORT]}
          onSearchClicked={onSearchClicked}
          onClick={() => setOpen(false)}
        />
      )}
      {activeTab === VIRTUALS && (
        <VirtualSportBurger
          config={segmentedItems[VIRTUALS]}
          onClick={() => setOpen(false)}
        />
      )}
      {activeTab === CASINO && (
        <CasinoCommonBurgerMenu
          onClick={() => setOpen(false)}
          config={segmentedItems[CASINO]}
          casinoType={CASINO_TYPE.CASINO}
        />
      )}
      {activeTab === CASINO_LIVE && (
        <CasinoCommonBurgerMenu
          onClick={() => setOpen(false)}
          config={segmentedItems[CASINO_LIVE]}
          casinoType={CASINO_TYPE.CASINO_LIVE}
        />
      )}
      {activeTab === INSTANT_GAMES && (
        <CasinoCommonBurgerMenu
          onClick={() => setOpen(false)}
          config={segmentedItems[INSTANT_GAMES]}
          casinoType={CASINO_TYPE.INSTANT_GAMES}
        />
      )}
    </Box>
  );
};

export default Menu;
