import { memo } from 'react';
import clsx from 'clsx';
import { AText, Box, Checkbox } from '@alf/uikit';
import { LocalizedNavLink } from '@namespace/i18n';
import { Flag, Icon } from '@namespace/icons2';
import { PinnedIcon } from '../PinnedIcon';

import styles from './index.module.css';

export const MenuItem = memo((props) => {
  const {
    name,
    to,
    count,
    countryId,
    fontSize = 'm',
    onClick,
    toggleMenu,
    isActive,
    isExpanded,
    withCounter,
    withExpandIcon,
    withIcon = true,
    withCheckbox,
    withPinIcon,
    isPinned,
    isCyberSport,
    categoryId,
    className,
    dataAttr = {}
  } = props;
  const isIconExist = countryId || countryId === 0;
  const classes = clsx(
    styles.root,
    isActive && styles.active,
    isExpanded && styles.expanded,
    !isIconExist && !isCyberSport && styles.isNoIcon,
    className
  );

  return (
    <LocalizedNavLink
      to={to}
      className={classes}
      activeClassName={styles.active}
      isActive={() => isActive}
      onClick={onClick}
      {...dataAttr}
    >
      {isIconExist && (
        <div className={withIcon ? styles.iconWrap : ''}>
          <Flag
            data-role={`menu-item-flag-${countryId}`}
            flagId={countryId}
            size="sm"
            className={styles.flag}
          />
        </div>
      )}
      <Box flexGrow={1} className={styles.nameWrap}>
        <AText
          breed="B"
          size={fontSize}
          data-role="menu-item-name"
          color="sm_txt_color_3"
          overflow="ellipsis"
          className={styles.decorationText}
        >
          {name}
        </AText>
      </Box>
      {withPinIcon && (
        <PinnedIcon
          isPinned={isPinned}
          categoryId={categoryId}
          size="s"
          type="category"
        />
      )}
      {withCounter && (
        <Box
          justify="center"
          align="center"
          flexShrink={0}
          className={styles.count}
          data-role="events-counter"
        >
          <AText breed="R" size="xs" color="sm_txt_color_1">
            {count}
          </AText>
        </Box>
      )}
      {withCheckbox && (
        <Checkbox
          className={styles.checkboxWrapper}
          checked={isActive}
          classNames={{
            checkboxInputClassName: styles.checkboxInput,
            checkboxClassName: styles.checkboxClassName,
            checkedClassName: styles.checkedClassName,
            labelClassName: styles.labelClassName
          }}
        />
      )}
      {withExpandIcon && (
        <Icon
          name={`icons/general/nav/${isExpanded ? 'collapse' : 'expand'}`}
          data-role={`menu-item-${isExpanded ? 'collapse' : 'expand'}-icon`}
          color="sm_txt_color_1"
          size="s"
          onClick={(e) => {
            if (toggleMenu) {
              e.preventDefault();
              e.stopPropagation();
              toggleMenu();
            }
          }}
        />
      )}
    </LocalizedNavLink>
  );
});

MenuItem.displayName = 'MenuItem';
