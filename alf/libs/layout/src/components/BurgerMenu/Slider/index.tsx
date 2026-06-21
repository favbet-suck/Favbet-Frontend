import { memo, useCallback, useContext, useRef } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SiteSettingsContext, useConfig } from '@namespace/cms';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type MenuItem = {
  link: string;
  isLink: boolean;
  tag: string;
  logoUrl: string;
  title: string;
  forceActive: boolean;
  userSegments: string[];
};

type MenuItems = Record<string, MenuItem>;

const Slider = ({
  activeTab,
  changeActiveTab,
  id,
  segmentedItems
}: {
  activeTab: string;
  changeActiveTab: (item: string) => void;
  id: string;
  segmentedItems?: MenuItems;
}) => {
  const myRef = useRef<HTMLElement | null>(null);
  const { t } = useI18n();
  const { config } = useConfig(id);
  const { mainMenuItems }: { mainMenuItems: MenuItems } = config || {};
  const menuItems = segmentedItems || mainMenuItems;
  const [{ menuTags }] = useContext<
    [
      {
        menuTags: Record<
          string,
          { tagBackground: string; [x: string]: unknown }
        >;
      }
    ]
  >(SiteSettingsContext);

  const onChangeActiveTab = useCallback(
    (item: string, index: number) => () => {
      const { link, title, isLink } = menuItems[item] || {};
      logAction(LOG_ACTIONS.BURGER_MENU_CLICK, {
        BurgerItemName: title,
        indexItem: index + 1,
        link
      });
      changeActiveTab(item);
      if (isLink && myRef.current) {
        myRef.current.scrollTo(0, 0);
      }
    },
    [myRef]
  );

  return Object.keys(menuItems).length > 0 ? (
    <Box ref={myRef} className={styles.container}>
      {Object.keys(menuItems).map((tab, index) => {
        const { link, isLink, tag, logoUrl, title, forceActive } =
          menuItems[tab];
        const titleConfig = title ? t(title) : '';
        const tagColor = menuTags[tag]?.tagBackground;
        const isActive = forceActive || tab === activeTab;

        return isLink ? (
          <LocalizedNavLink
            data-role={`burger-item-${tab}`}
            className={styles.tabLink}
            key={tab}
            to={link}
            onClick={onChangeActiveTab(tab, index)}
          >
            <Box
              align="center"
              justify="around"
              direction="column"
              padding="xs"
              className={styles.tab}
            >
              {tag && (
                <Box
                  className={styles.burgerTag}
                  padding="0 xs"
                  style={{
                    backgroundColor: tagColor
                  }}
                >
                  <AText breed="BU" size="2xs" color="txt_color_4">
                    {t(`burger.slider.${tag}`)}
                  </AText>
                </Box>
              )}
              {logoUrl ? (
                <Box className={styles.imgWrapper}>
                  <img
                    className={`${
                      titleConfig
                        ? styles.imgWrapperTitle
                        : styles.imgWrapperNoTitle
                    }`}
                    src={logoUrl}
                    alt="logo burger"
                  />
                </Box>
              ) : (
                <Icon
                  className={styles.icon}
                  name={`icons/nav_menu/${tab}`}
                  color={`header_txt_${isActive ? '2' : '1'}`}
                />
              )}
              {titleConfig && (
                <AText
                  className={styles.tabText}
                  align="center"
                  breed="BU"
                  size="s"
                  color={`header_txt_${isActive ? '2' : '1'}`}
                >
                  {titleConfig}
                </AText>
              )}
            </Box>
          </LocalizedNavLink>
        ) : (
          <Box
            data-role={`burger-item-${tab}`}
            align="center"
            justify="around"
            direction="column"
            padding="xs"
            key={tab}
            className={clsx(styles.tab, isActive && styles.active)}
            onClick={onChangeActiveTab(tab, index)}
          >
            {tag && (
              <Box
                className={styles.burgerTag}
                padding="0 xs"
                style={{
                  backgroundColor: tagColor
                }}
              >
                <AText breed="BU" size="2xs">
                  {t(`burger.slider.${tag}`)}
                </AText>
              </Box>
            )}
            {logoUrl ? (
              <Box className={styles.imgWrapper}>
                <img
                  className={`${
                    titleConfig
                      ? styles.imgWrapperTitle
                      : styles.imgWrapperNoTitle
                  }`}
                  src={logoUrl}
                  alt="logo burger"
                />
              </Box>
            ) : (
              <Icon
                className={styles.icon}
                name={`icons/nav_menu/${tab}`}
                color={`header_txt_${isActive ? '2' : '1'}`}
              />
            )}
            {titleConfig && (
              <AText
                className={styles.tabText}
                color={`header_txt_${isActive ? '2' : '1'}`}
                align="center"
                breed="BU"
                size="s"
              >
                {titleConfig}
              </AText>
            )}
          </Box>
        );
      })}
    </Box>
  ) : null;
};

export default memo(Slider);
