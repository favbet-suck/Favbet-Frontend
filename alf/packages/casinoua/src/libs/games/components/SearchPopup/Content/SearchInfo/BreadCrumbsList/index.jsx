import { memo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import BreadCrumbItem from '../BreadCrumbItem';

import styles from './index.module.css';

const BreadCrumbsList = ({
  title,
  selectedItemsList,
  onApplyClick,
  filter,
  onFilterItemClick
}) => {
  const onFilterItemClickHandler = useCallback(
    (name) => {
      onApplyClick(filter.filter((item) => name !== item));
    },
    [filter, onFilterItemClick, onApplyClick]
  );

  return (
    <Box align="center" justify="between" data-role="breadcrumbs-list">
      <AText
        className={styles.breadCrumbTitle}
        size="m"
        breed="RU"
        color="txt_color_1"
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

BreadCrumbsList.propTypes = {
  title: PropTypes.string.isRequired,
  selectedItemsList: PropTypes.array,
  onApplyClick: PropTypes.func.isRequired,
  filter: PropTypes.array,
  onFilterItemClick: PropTypes.func
};

export default memo(BreadCrumbsList);
