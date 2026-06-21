import { ReactElement, useContext } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS } from '@namespace/analytics';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';
import CollapsibleMenu from '../../common/CollapsibleMenu';
import {
  CollapsibleMenuClassNames,
  FooterMenuConfig,
  FooterMenuProps,
  ItemLinkProps,
  SiteSettingsContextProps,
  SubMenuProps
} from './types';

import styles from './index.module.css';

const ItemLink = ({
  link = '',
  title,
  className = '',
  activeClassName = ''
}: ItemLinkProps): ReactElement => (
  <LocalizedNavLink
    to={link}
    className={className}
    activeClassName={activeClassName}
  >
    {title}
  </LocalizedNavLink>
);

const SubMenu = ({ link, isCollapsible, ...rest }: SubMenuProps) => {
  if (link) {
    return (
      <CollapsibleMenu
        isCollapsible={false}
        TitleComponent={(props: ItemLinkProps) => <ItemLink {...props} />}
        analyticAction={LOG_ACTIONS.SECTION_OPEN}
        entryPoint="footer"
        {...rest}
      />
    );
  }
  return (
    <CollapsibleMenu
      isCollapsible={isCollapsible}
      analyticAction={LOG_ACTIONS.SECTION_OPEN}
      entryPoint="footer"
      {...rest}
    />
  );
};

export const FooterMenu = ({
  id,
  classNames = {},
  isCustomFooter = false,
  displayMoreIcon,
  displayLessIcon,
  collapsibleIconSize
}: FooterMenuProps) => {
  const {
    containerClass = '',
    itemClass = '',
    linkClass = '',
    activeLinkClass = '',
    collapsibleMenuClassNames = {}
  } = classNames;
  const [settings] = useContext(SiteSettingsContext) as [
    SiteSettingsContextProps
  ];
  const { turnOffCollapsibleFooter = {}, footer = { footerMenuConfig: {} } } =
    useOtherSettings();
  const { sectionForCollapsibleOff = [] } = turnOffCollapsibleFooter;
  const { isDesktop } = useDeviceStore();
  const { components = {}, componentsMobile = {} } = settings;
  const currentComponents = isCustomFooter ? componentsMobile : components;
  const { config = {} } = currentComponents[id] || footer?.footerMenuConfig;
  const { items = [] } = config as FooterMenuConfig;
  const { t } = useI18n();

  const subMenuClassNames: CollapsibleMenuClassNames = isCustomFooter
    ? {
        containerClass: styles.customFooter,
        itemClass: styles.customFooterItem,
        titleClass: styles.customFooterTitle,
        linkClass: styles.customFooterLink,
        menuClass: styles.customFooterMenu
      }
    : collapsibleMenuClassNames;

  return (
    <Box
      justify="between"
      align="start"
      flex="1"
      className={clsx(
        styles.containerClass,
        containerClass,
        isCustomFooter && styles.customFooter
      )}
    >
      {items.map(({ title, link, items: subItems = [] }, idx) => {
        const isCustomCollapsibleOff = !!sectionForCollapsibleOff?.find(
          (item: string) => item.toLowerCase() === title.toLowerCase()
        );
        return subItems.length ? (
          <SubMenu
            data-role={title}
            // eslint-disable-next-line react/no-array-index-key
            key={idx}
            title={title}
            link={link}
            items={subItems}
            isCollapsible={
              isCustomCollapsibleOff ? false : !isDesktop || isCustomFooter
            }
            classNames={subMenuClassNames}
            displayMoreIcon={displayMoreIcon}
            displayLessIcon={displayLessIcon}
            collapsibleIconSize={collapsibleIconSize}
          />
        ) : (
          <Box
            align="center"
            margin="0 m 0 m"
            // eslint-disable-next-line react/no-array-index-key
            key={idx}
            className={itemClass}
          >
            <ItemLink
              link={link}
              title={t(title)}
              className={clsx(styles.link, linkClass)}
              activeClassName={clsx(styles.active, activeLinkClass)}
            />
          </Box>
        );
      })}
    </Box>
  );
};

export default FooterMenu;
