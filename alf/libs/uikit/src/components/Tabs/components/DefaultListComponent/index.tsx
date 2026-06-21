import { FC, Fragment, ReactNode } from 'react';
import clsx from 'clsx';
import { kebabCase } from 'lodash-es';
import { AText } from '../../../AText';
import { Box } from '../../../Box';
import { isTabActive } from '../../utils/isTabActive';

import styles from '../../index.module.css';

interface TabItem {
  label: string;
  link?: string;
  counter?: string | number;
  title?: string;
  disabled?: boolean;
}

interface ItemProps {
  label: string;
  index: number;
  counter?: string | number;
  tabIndex?: number;
  isActive: boolean;
  handleClick: (index: number) => void;
  tabClassName?: string;
  counterClassName?: string;
  tabActiveClassName?: string;
  tabTextClassName?: string;
}

const Item: FC<ItemProps> = ({
  label,
  index,
  counter,
  tabIndex,
  isActive,
  handleClick,
  tabClassName = '',
  counterClassName = '',
  tabActiveClassName = '',
  tabTextClassName = ''
}) => {
  return (
    <Box
      data-role={`tabs-item-${kebabCase(label)}`}
      key={label}
      onClick={() => handleClick(index)}
      className={`
        ${styles.tab}
        ${
          tabIndex === index || isActive
            ? `${styles.active} ${tabActiveClassName}`
            : ''
        }
        ${tabClassName}
      `}
      align="center"
      justify="center"
    >
      <AText
        className={clsx(styles.tabText, tabTextClassName)}
        size="m"
        breakWord="keep-all"
      >
        {label}
      </AText>
      {Boolean(counter) && (
        <Box
          align="center"
          justify="center"
          className={`${styles.counter} ${counterClassName}`}
        >
          <AText breed="R" size="xs" color="po_txt_color_5">
            {counter}
          </AText>
        </Box>
      )}
    </Box>
  );
};

interface LocalizedNavLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  'data-role'?: string;
  replace?: boolean;
}

interface DefaultListComponentProps {
  list: TabItem[];
  tabIndex: number;
  handleClick: (index: number) => void;
  tabClassName?: string;
  counterClassName?: string;
  tabActiveClassName?: string;
  tabLinkClassName?: string;
  tabTextClassName?: string;
  LocalizedNavLink: FC<LocalizedNavLinkProps>;
  pathname: string;
  replace?: boolean;
}

export const DefaultListComponent: FC<DefaultListComponentProps> = ({
  list,
  tabIndex,
  handleClick,
  tabClassName = '',
  counterClassName = '',
  tabActiveClassName = '',
  tabLinkClassName,
  tabTextClassName = '',
  LocalizedNavLink,
  pathname,
  replace
}) => {
  return (
    <>
      {list
        .filter(({ disabled }) => !disabled)
        .map(({ label, link, counter }, index) => {
          const item = (
            <Item
              index={index}
              label={label}
              counter={counter}
              handleClick={handleClick}
              tabClassName={tabClassName}
              tabIndex={!link ? tabIndex : undefined}
              isActive={isTabActive(pathname, link)}
              counterClassName={counterClassName}
              tabActiveClassName={tabActiveClassName}
              tabTextClassName={tabTextClassName}
            />
          );

          return link ? (
            <LocalizedNavLink
              data-role={`tabs-item-${label}`}
              key={label}
              to={link}
              className={clsx(styles.link, tabLinkClassName)}
              replace={replace}
            >
              {item}
            </LocalizedNavLink>
          ) : (
            <Fragment key={label}>{item}</Fragment>
          );
        })}
    </>
  );
};
