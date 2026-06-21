import { FC } from 'react';
import clsx from 'clsx';
import { SKELET_ITEMS_COUNT } from '../../constants';

import styles from './index.module.css';

interface ClassNames {
  classNameWrapper?: string;
  classNameItem?: string;
}

interface SkeletTableProps {
  classNames?: ClassNames;
  skeletItems?: number;
  withoutWrapper?: boolean;
}

export const SkeletTable: FC<SkeletTableProps> = ({
  classNames = {},
  skeletItems = SKELET_ITEMS_COUNT,
  withoutWrapper = false
}) => {
  const itemList = new Array(skeletItems).fill(1);
  const { classNameWrapper, classNameItem } = classNames;

  const itemsList = itemList.map((_, index) => (
    <div
      key={index} // eslint-disable-line react/no-array-index-key
      className={clsx(
        styles.skeletAnimation,
        styles.skeletTableItem,
        classNameItem
      )}
      data-role={`skelet-table-item_${index}`}
    />
  ));

  if (withoutWrapper) {
    return <>{itemsList}</>;
  }

  return (
    <div
      className={`${styles.skeletTableWrapper} ${classNameWrapper}`}
      data-role="skelet-table-wrapper"
    >
      {itemsList}
    </div>
  );
};
