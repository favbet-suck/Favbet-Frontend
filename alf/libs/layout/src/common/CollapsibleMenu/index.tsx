import { ComponentType, FC, ReactElement, useEffect, useState } from 'react';
import { kebabCase } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { GenericLink } from '../GenericLink';

import styles from './index.module.css';

type MenuItem = {
  title: string;
  link: string;
  isTargetBlank?: boolean;
};

type ClassNames = {
  containerClass?: string;
  itemClass?: string;
  titleClass?: string;
  menuItemClass?: string;
  menuClass?: string;
  linkClass?: string;
  linkCustomClass?: string;
};

type CollapsibleMenuProps = {
  'data-role'?: string;
  title?: string;
  items?: MenuItem[];
  isCollapsible?: boolean;
  isCollapsedDefault?: boolean;
  classNames?: ClassNames;
  TitleComponent?: ComponentType<{
    className?: string;
    title?: string;
    link?: string;
    activeClassName?: string;
  }> | null;
  displayMoreIcon?: string;
  displayLessIcon?: string;
  collapsibleIconSize?: 'xs' | 's' | 'm' | 'l' | 'xl';
  analyticAction?: string;
  entryPoint?: string;
};

const CollapsibleMenu: FC<CollapsibleMenuProps> = ({
  'data-role': dataRole,
  title = '',
  items = [],
  isCollapsible = true,
  isCollapsedDefault = true,
  classNames = {},
  TitleComponent = null,
  displayMoreIcon = 'icons/general/nav/dropdown-down',
  displayLessIcon = 'icons/general/nav/dropdown-up',
  collapsibleIconSize = 's',
  analyticAction,
  entryPoint
}): ReactElement => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(isCollapsedDefault);
  const { t } = useI18n();

  const {
    containerClass = '',
    itemClass = '',
    titleClass = '',
    menuItemClass = '',
    menuClass = '',
    linkClass = '',
    linkCustomClass = ''
  } = classNames;

  useEffect(() => {
    if (!isCollapsible) {
      setIsCollapsed(false);
    }
  }, [isCollapsible]);

  const collapseClickHandler = () => {
    if (isCollapsible) {
      return setIsCollapsed(!isCollapsed);
    }

    return () => {};
  };

  return (
    <Box
      data-role={dataRole}
      direction="column"
      className={`${styles.container} ${containerClass}`}
    >
      <Box
        className={`${itemClass} ${isCollapsible ? styles.cursorPointer : ''}`}
        flexGrow="1"
        onClick={collapseClickHandler}
        justify="between"
        align="center"
      >
        {TitleComponent ? (
          <TitleComponent
            className={`${styles.title} ${titleClass}`}
            title={t(title)}
          />
        ) : (
          <AText
            className={`${styles.title} ${titleClass}`}
            size="l"
            color="footer_txt_2"
            typeface="fbDisplay"
          >
            {t(title)}
          </AText>
        )}
        {isCollapsible && (
          <Icon
            name={`${isCollapsed ? displayMoreIcon : displayLessIcon}`}
            color="footer_txt_2"
            size={collapsibleIconSize}
          />
        )}
      </Box>
      {!isCollapsed && (
        <ul className={`${styles.menu} ${menuClass}`}>
          {items.map(({ title: itemTitle, link, isTargetBlank = false }) => (
            <li
              data-role={itemTitle && kebabCase(itemTitle)}
              key={itemTitle}
              className={`${styles.menuItem} ${menuItemClass}`}
            >
              <GenericLink
                itemTitle={itemTitle}
                link={link}
                linkClass={linkClass}
                linkCustomClass={linkCustomClass}
                isTargetBlank={isTargetBlank}
                analyticAction={analyticAction}
                entryPoint={entryPoint}
              />
            </li>
          ))}
        </ul>
      )}
    </Box>
  );
};

export default CollapsibleMenu;
