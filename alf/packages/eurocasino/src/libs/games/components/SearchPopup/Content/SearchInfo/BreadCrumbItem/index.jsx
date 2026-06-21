import { memo } from 'react';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const BreadCrumbItem = ({ onFilterItemClick, name, id }) => {
  const { t } = useI18n();

  const handleClick = () => {
    onFilterItemClick(id);
  };
  return (
    <Box
      align="center"
      className={styles.breadCrumbItem}
      data-role={`breadcrumbs-list-title_${id}`}
    >
      <AText
        className={styles.breadCrumbText}
        transform="capitalize"
        color="txt_color_2"
        size="s"
        data-role="breadcrumbs-list-name"
      >
        {t(name)}
      </AText>
      <Box>
        <Icon
          className={styles.closeIcon}
          onClick={handleClick}
          size="xs"
          color="txt_color_2"
          name="icons/general/action/close"
          date-role="c-search-modal-breadCrumb-remove"
        />
      </Box>
    </Box>
  );
};

BreadCrumbItem.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  onFilterItemClick: PropTypes.func.isRequired
};

export default memo(BreadCrumbItem);
