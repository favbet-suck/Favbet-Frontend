import { memo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const BreadCrumbItem = ({
  onFilterItemClick,
  name,
  id
}: {
  name: string;
  id: string;
  onFilterItemClick: (id: string) => void;
}) => {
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
        bold={true}
        transform="capitalize"
        color="btn_secondary_color_3"
        size="s"
        data-role="breadcrumbs-list-name"
      >
        {t(name)}
      </AText>
      <Icon
        className={styles.closeIcon}
        onClick={handleClick}
        size="xs"
        color="btn_secondary_color_3"
        name="icons/general/action/close"
        date-role="c-search-modal-breadCrumb-remove"
      />
    </Box>
  );
};

export default memo(BreadCrumbItem);
