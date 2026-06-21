import { useContext, useMemo } from 'react';
import { SiteSettingsContext, useConfig } from '@namespace/cms';
import {
  SubMenu as CommonSubMenu,
  UserSettings,
  useUserSettings
} from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useUserSegmentsIncludes } from '@namespace/segments';

type MenuItem = {
  title: string;
  tag?: string;
  logoUrl?: string;
  userSegments?: string[];
  tagColor?: string;
  [key: string]: unknown;
};

type RawMenuItem = {
  title: string;
  tag?: string;
  logoUrl?: string;
  userSegments?: string[];
  [key: string]: unknown;
};

type SubMenuConfig = {
  containerDataRole?: string;
  mainMenu?: RawMenuItem[];
  secondMenu?: RawMenuItem[];
  disableUserSettings?: boolean;
};

type MenuTag = {
  tagBackground?: string;
  [key: string]: unknown;
};

type MenuTags = {
  [key: string]: MenuTag;
};

type SiteSettings = {
  menuTags?: MenuTags;
  [key: string]: unknown;
};

const SubMenu = ({ id }: { id: string }) => {
  const { t } = useI18n();
  const { config }: { config: SubMenuConfig } = useConfig(id);
  const {
    containerDataRole,
    mainMenu = [],
    secondMenu = [],
    disableUserSettings = false
  }: SubMenuConfig = config || {};
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { menuTags = {} }: { menuTags?: MenuTags } = settings;
  const {
    showTimeZoneSelector,
    showLineSettings,
    isShowLanguageUserSettings,
    showCoefSwitcher,
    showSettings
  } = useUserSettings();
  const filterSegments = useUserSegmentsIncludes();

  const mainSegmentedItems: MenuItem[] = useMemo(
    () =>
      mainMenu
        .map(
          ({ title, tag, logoUrl, ...rest }: RawMenuItem): MenuItem => ({
            title: t(`header.submenu.${title}`),
            tag: tag ? t(`header.submenu.${tag}`) : '',
            logoUrl,
            tagColor: menuTags[tag || '']?.tagBackground,
            ...rest
          })
        )
        .filter((item: MenuItem) => filterSegments(item.userSegments)),
    [t, mainMenu, filterSegments, menuTags]
  );

  const secondarySegmentedItems: MenuItem[] = useMemo(
    () =>
      secondMenu
        .map(
          ({ title, ...rest }: RawMenuItem): MenuItem => ({
            title: title ? t(`header.submenu.${title}`) : '',
            ...rest
          })
        )
        .filter((item: MenuItem) => filterSegments(item.userSegments)),
    [t, secondMenu, filterSegments]
  );

  return (
    <CommonSubMenu
      containerDataRole={containerDataRole}
      mainMenuItems={mainSegmentedItems}
      SecondaryItems={
        disableUserSettings ? null : (
          <UserSettings
            items={secondarySegmentedItems}
            showTimeZoneSelector={showTimeZoneSelector}
            showCoefSwitcher={showCoefSwitcher}
            showLineSettings={showLineSettings}
            isShowLanguageUserSettings={isShowLanguageUserSettings}
            showSettings={showSettings}
          />
        )
      }
    />
  );
};

export default SubMenu;
