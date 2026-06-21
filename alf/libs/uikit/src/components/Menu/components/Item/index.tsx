import {
  ComponentType,
  FC,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';
import clsx from 'clsx';
import { Icon } from '@namespace/icons2';
import { AText } from '../../../AText';
import { Box } from '../../../Box';

import styles from './index.module.css';

interface ItemProps {
  item: {
    link?: string;
    title: string;
    isActive?: boolean;
    isExpanded?: boolean;
    items?: Array<ItemProps['item']>;
    onClick?: () => void;
  };
  NavLink?: ComponentType<{ to: string; children: ReactNode }>;
  menu?: ReactNode;
  isTop?: boolean;
}

export const Item: FC<ItemProps> = ({ item, NavLink, menu, isTop }) => {
  const {
    link,
    title,
    isActive = false,
    isExpanded = false,
    items,
    onClick = () => {}
  } = item;

  const [isMenuOpen, setMenuOpen] = useState(isExpanded);
  const [isActiveItem, setIsActiveItem] = useState(false);
  const isExpandable = useMemo(() => Boolean(items?.length), [items]);

  useEffect(() => {
    // Hack for the item to be active after hydration
    setIsActiveItem(isActive);
  }, [isActive]);

  const className = clsx([
    styles.item,
    !isExpandable && styles.notExpandable,
    isActiveItem && styles.active,
    isTop && styles.top,
    isMenuOpen && styles.expanded
  ]);

  const toggleExpand = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuOpen((prevState) => !prevState);
  }, []);

  const itemProps = link ? { component: NavLink, to: link } : { onClick };

  return (
    <Box direction="column" component="li">
      <Box className={className} align="center" padding="s" {...itemProps}>
        {isExpandable && (
          <Icon
            name={`icons/general/nav/${isMenuOpen ? 'arrow-up' : 'arrow-down'}`}
            size="xs"
            className={styles.icon}
            onClick={toggleExpand}
          />
        )}
        <AText
          size={isTop ? 'l' : 'm'}
          breed={isActiveItem || isTop ? 'B' : 'R'}
          className={styles.title}
        >
          {title}
        </AText>
      </Box>
      {isMenuOpen && isExpandable && <Box padding="0 m">{menu}</Box>}
    </Box>
  );
};
