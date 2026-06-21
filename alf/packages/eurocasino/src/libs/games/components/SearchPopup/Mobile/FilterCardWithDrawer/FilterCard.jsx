import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const FilterCard = ({
  toggleDrawer,
  selectedQuantity,
  cardTitleTextKey,
  filterId
}) => {
  const { t } = useI18n();

  return (
    <Box
      className={styles.filterCard}
      onClick={toggleDrawer}
      data-role={`filter-card${filterId ? `_${filterId}` : ''}`}
    >
      <AText
        size="s"
        color="txt_color_1"
        breed="BU"
        data-role="filter-card-title"
      >
        {t(cardTitleTextKey)}
      </AText>
      <Box align="center" data-role="filter-card-quantity-section">
        {selectedQuantity ? (
          <Box
            align="center"
            data-role="filter-card-quantity-container"
            margin="0 xs"
          >
            <AText
              breed="BU"
              size="s"
              color="txt_color_1"
              data-role="filter-card-quantity-value"
            >
              ({selectedQuantity})
            </AText>
          </Box>
        ) : null}
        <Icon
          name="icons/general/nav/arrow-down"
          size="s"
          color="line_header_txt"
          data-role="filter-card-icon"
        />
      </Box>
    </Box>
  );
};
