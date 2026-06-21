import { ReactElement, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  type LinkNavigationMenuItem,
  type MenuItemClassNames,
  type SimpleNavigationMenuItem
} from '../../types';
import { ItemIcon } from '../ItemIcon';

import styles from './index.module.css';

export type MenuItem = Omit<
  SimpleNavigationMenuItem | LinkNavigationMenuItem,
  'icon'
> & { icon?: string | ReactElement };

export const MenuItem = <T extends MenuItem>({
  item,
  classNames,
  onClick = () => {},
  isMenuCollapsed
}: {
  item: T;
  onClick?: (item: T, e: React.MouseEvent<HTMLElement>) => void;
  classNames?: MenuItemClassNames;
  isMenuCollapsed?: boolean;
}) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();
  const [tooltipPos, setTooltipPos] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const { label, icon, isIconActive, isActive, rightContent } = item;

  useEffect(() => {
    const target = targetRef.current;
    if (!target || !isMenuCollapsed) {
      setTooltipPos(null);
      return;
    }

    const handleMouseOver = (e: MouseEvent) => {
      if (!target.contains(e.relatedTarget as Node)) {
        const rect = target.getBoundingClientRect();
        setTooltipPos({
          top: rect.top + rect.height / 2,
          left: rect.right
        });
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!target.contains(e.relatedTarget as Node)) {
        setTooltipPos(null);
      }
    };

    target.addEventListener('mouseover', handleMouseOver);
    target.addEventListener('mouseout', handleMouseOut);

    // eslint-disable-next-line consistent-return
    return () => {
      target.removeEventListener('mouseover', handleMouseOver);
      target.removeEventListener('mouseout', handleMouseOut);
    };
  }, [isMenuCollapsed]);

  return (
    <Box
      className={clsx(
        styles.wrapper,
        classNames?.wrapper,
        isActive && styles.active,
        isMenuCollapsed && styles.menuCollapsed
      )}
      onClick={(e) => onClick(item, e)}
      ref={targetRef}
    >
      <ItemIcon
        icon={icon}
        label={label}
        isIconActive={isIconActive}
        isMenuCollapsed={isMenuCollapsed}
        classNames={classNames?.icon}
      />

      <AText
        size="m"
        breed="R"
        className={clsx(styles.itemText, classNames?.text)}
      >
        {t(label || '')}
      </AText>
      {rightContent && (
        <Box className={styles.rightContent}>{rightContent}</Box>
      )}
      {tooltipPos &&
        // to create tooltip we use fixed positioning because there is 'overflow' on parent elements
        // also use portal because the parent element is sticky
        createPortal(
          <Box
            className={clsx(styles.tooltip, classNames?.tooltip)}
            style={{ top: tooltipPos?.top, left: tooltipPos?.left }}
          >
            <AText size="m" breed="B" className={styles.tooltipText}>
              {t(label || '')}
            </AText>
          </Box>,
          document.body
        )}
    </Box>
  );
};
