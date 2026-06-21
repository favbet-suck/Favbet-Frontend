import { FC, memo } from 'react';
import { AText } from '../../../AText';
import { Box } from '../../../Box';
import { Item } from '../Item';

import styles from './index.module.css';

interface Item {
  title: string;
  description?: string;
  iconUrl?: string;
}

interface ListProps {
  title?: string;
  items: { eventId: string; [key: string]: unknown }[];
  onSelect: (item: { eventId: string; [key: string]: unknown }) => void;
  query?: string;
  className?: string;
  'data-role'?: string;
}

export const List: FC<ListProps> = memo(
  ({
    title,
    items,
    onSelect,
    query,
    className = '',
    'data-role': dataRole
  }) => {
    return (
      <Box
        direction="column"
        className={`${styles.general} ${className}`}
        data-role="search-results-container"
      >
        {Boolean(title) && (
          <Box
            padding="0 m"
            align="center"
            className={styles.title}
            data-role={dataRole}
          >
            <AText breed="B" size="l" color="search_txt_title">
              {title}
            </AText>
          </Box>
        )}
        {items.map((item) => (
          <div key={item.eventId} onClick={() => onSelect(item)}>
            <Item
              title={String(item?.title || '')}
              subTitle={String(item?.subtitle || '')}
              query={query}
              {...item}
            />
          </div>
        ))}
      </Box>
    );
  }
);
