import { ComponentType, ReactNode, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { ALL_FILTER_TYPE } from '../../constants';
import { FilterData } from '../../types';
import { Filters } from './components/Filters';
import { NotificationMessagesList } from './components/NotificationMessagesList';

import styles from './index.module.css';

export type EmptySettingsProps = {
  Link: ComponentType<{
    to: string;
    className?: string;
    children?: ReactNode;
  }>;
  linkText: string;
  linkPath: string;
};

export type ItemProps = {
  iconSize?: string;
  categoryIconSize?: string;
  classNames?: Record<string, string>;
  iconColor?: string;
  customIcons?: Record<string, string>;
};

export const NotificationMessages = ({
  imgName,
  imgSize,
  classNames,
  itemProps,
  emptySettings
}: {
  imgName?: string;
  imgSize?: number;
  classNames?: {
    filterDropdownWrapperClassName?: string;
    wrapperClassName?: string;
    containerClassName?: string;
    filterButtonClassName?: string;
    itemContainer?: string;
    itemContent?: string;
    imageClassName?: string;
    detailsButton?: string;
    emptyStateWrapperClass?: string;
    emptyStateTextClass?: string;
    emptyStateSubTextClass?: string;
  };
  itemProps?: ItemProps;
  emptySettings?: EmptySettingsProps;
}) => {
  const defaultFilter: FilterData = {
    dateOptionId: '90',
    status: ALL_FILTER_TYPE,
    category: ALL_FILTER_TYPE
  };
  const [filter, setFilter] = useState(defaultFilter);

  const currentFilter = { ...defaultFilter, ...filter };

  const {
    filterDropdownWrapperClassName = '',
    wrapperClassName = '',
    filterButtonClassName = ''
  } = classNames || {};

  return (
    <Box
      direction="column"
      className={clsx(styles.container, wrapperClassName)}
    >
      <Filters
        setFilter={setFilter}
        classNames={{
          filterClassName: styles.filterWrapper,
          filterDropdownWrapperClassName,
          filterButtonClassName
        }}
        data-role="messages"
      />
      <NotificationMessagesList
        imgName={imgName}
        imgSize={imgSize}
        classNames={classNames}
        currentFilter={currentFilter}
        itemProps={itemProps}
        emptySettings={emptySettings}
      />
    </Box>
  );
};
