import { ComponentType, FC, memo, ReactNode } from 'react';
import clsx from 'clsx';
import { AText } from '../AText';
import { Box } from '../Box';

import styles from './index.module.css';

interface Item {
  id: string | number;
  link: string;
  title: string;
  Icon?: ReactNode;
  count?: number;
  isPinned?: boolean;
  tag?: string;
  tagColor?: string;
  logoUrl?: string;
}

interface ClassNames {
  iconClass?: string;
  listItemClass?: string;
}

interface ListProps {
  items: Item[];
  isShowPinned?: boolean;
  LocalizedNavLink: ComponentType<{
    to: string;
    onClick?: () => void;
    className?: string;
    children: ReactNode;
  }>;
  isActive?: (link: string) => boolean;
  classNames?: ClassNames;
  PinComponent?: ComponentType<{
    isPinned: boolean;
    sportId: string | number;
  }>;
  onClick?: () => void;
  'data-role'?: string;
}

export const List: FC<ListProps> = memo(
  ({
    items = [],
    isShowPinned = false,
    LocalizedNavLink,
    isActive,
    classNames = {
      iconClass: '',
      listItemClass: ''
    },
    PinComponent = null,
    onClick,
    'data-role': dataRole
  }) =>
    items.length > 0 ? (
      <Box direction="column" className={styles.container}>
        {items.map(
          ({
            id,
            link,
            title,
            Icon,
            count,
            isPinned,
            tag,
            tagColor,
            logoUrl
          }) => (
            <LocalizedNavLink
              key={link}
              to={link}
              onClick={onClick}
              className={styles.link}
            >
              <Box
                align="center"
                justify="between"
                className={clsx(styles.item, isActive?.(link) && styles.active)}
                data-role={dataRole ? `${dataRole}-item-${id}` : ''}
              >
                {logoUrl ? (
                  <Box className={styles.imgWrapper}>
                    <img
                      className={styles.imgIcon}
                      src={logoUrl}
                      alt="logo burger"
                    />
                  </Box>
                ) : (
                  <>
                    {Icon}
                    <AText
                      breed="BU"
                      size="m"
                      className={`${styles.title} ${classNames.listItemClass}`}
                      data-role={dataRole ? `${dataRole}-item-${id}-text` : ''}
                    >
                      {title}
                    </AText>
                  </>
                )}
                {tag && (
                  <Box
                    className={styles.burgerSubMenuTag}
                    padding="0 xs"
                    style={{ backgroundColor: tagColor }}
                  >
                    <AText breed="BU" size="xs" color="txt_color_4">
                      {tag}
                    </AText>
                  </Box>
                )}
                <Box>
                  {isShowPinned && PinComponent && (
                    <PinComponent isPinned={isPinned || false} sportId={id} />
                  )}
                  {count !== undefined && (
                    <Box
                      className={styles.count}
                      align="center"
                      justify="center"
                    >
                      <AText
                        breed="R"
                        size="xs"
                        color="sm_txt_color_1"
                        data-role={
                          dataRole ? `${dataRole}-item-${id}-counter` : ''
                        }
                      >
                        {count}
                      </AText>
                    </Box>
                  )}
                </Box>
              </Box>
            </LocalizedNavLink>
          )
        )}
      </Box>
    ) : null
);
