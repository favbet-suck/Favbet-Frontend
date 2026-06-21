import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { FILTER_TYPES } from '@namespace/games';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const SingleCategoryItem = ({
  isActive,
  isDisabled,
  categoryData,
  onFilterItemClick
}) => {
  const { t } = useI18n();

  const { logo, id, title } = categoryData;
  return (
    <Box
      className={clsx([
        styles.categoryChip,
        isActive && styles.selectedCategory,
        isDisabled && styles.categoryDisabled
      ])}
      onClick={() => onFilterItemClick(id, FILTER_TYPES.CATEGORIES)}
      key={`${title}-${id}`}
      role="presentation"
      data-role={`${isDisabled ? 'disabled_' : ''}${isActive ? 'active_' : ''}categoryItem_${id}`}
    >
      <Box
        className={styles.categoryImgWrapper}
        margin="0 s 0 0"
        align="center"
        justify="center"
        data-role="category-logo-wrapper"
      >
        <img
          className={styles.categoryImg}
          src={logo}
          alt=""
          data-role="category-logo-image"
        />
      </Box>
      <AText
        className={styles.categoryName}
        breed="B"
        size="m"
        align="center"
        color="txt_color_2"
        data-role="category-item-text"
      >
        {t(title)}
      </AText>
    </Box>
  );
};
