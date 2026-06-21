import { memo, useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import BreadCrumbItem from '../BreadCrumbItem';

import styles from './index.module.css';

const BreadCrumbsList = ({
  title,
  selectedItemsList,
  onApplyClick,
  filter
}: {
  title: string;
  selectedItemsList: { name: string; id: string }[];
  onApplyClick: (selected: string[]) => void;
  filter: string[];
}) => {
  const onFilterItemClickHandler = useCallback(
    (name: string) => {
      onApplyClick(filter.filter((item) => name !== item));
    },
    [filter, onApplyClick]
  );

  return (
    <Box align="center" justify="between" data-role="breadcrumbs-list">
      <AText
        className={styles.breadCrumbTitle}
        transform="capitalize"
        size="s"
        bold={true}
        color="txt_color_3"
        data-role="breadcrumbs-list-title"
      >
        {`${title}:`}
      </AText>
      {selectedItemsList.map(({ name, id }) => (
        <BreadCrumbItem
          onFilterItemClick={onFilterItemClickHandler}
          key={id}
          name={name}
          id={id}
        />
      ))}
    </Box>
  );
};

export default memo(BreadCrumbsList);
