import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { FILTER_TYPES } from '../../../../../constants';

import styles from './index.module.css';

export const SingleCategoryItem = ({
  isActive,
  isDisabled,
  categoryData,
  onFilterItemClick
}: {
  isActive: boolean;
  isDisabled: boolean;
  categoryData: { logo: string; id: string; title: string };
  onFilterItemClick: (id: string, type: string) => void;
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
        breed="RU"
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
