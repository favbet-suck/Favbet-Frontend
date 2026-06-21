import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const FilterCard = ({
  toggleDrawer,
  selectedQuantity,
  cardTitleTextKey,
  filterId
}: {
  toggleDrawer: () => void;
  selectedQuantity?: number;
  cardTitleTextKey: string;
  filterId?: string;
}) => {
  const { t } = useI18n();

  return (
    <Box
      className={styles.filterCard}
      onClick={toggleDrawer}
      data-role={`filter-card${filterId ? `_${filterId}` : ''}`}
    >
      <AText
        size="m"
        color="txt_color_1"
        transform="uppercase"
        className={styles.cardTitle}
        data-role="filter-card-title"
      >
        {t(cardTitleTextKey)}
      </AText>
      <Box align="center" data-role="filter-card-quantity-section">
        {selectedQuantity ? (
          <Box
            align="center"
            className={styles.cardRightText}
            data-role="filter-card-quantity-container"
          >
            <AText
              size="m"
              color="txt_color_1"
              data-role="filter-card-quantity-label"
            >
              {`${t('web.games.search.filters.selected')}:`}
            </AText>
            <AText
              breed="BU"
              size="m"
              color="txt_color_1"
              className={styles.cardTextQuantity}
              data-role="filter-card-quantity-value"
            >
              {selectedQuantity}
            </AText>
          </Box>
        ) : null}
        <Icon
          name="icons/general/nav/arrow-down"
          size="m"
          color="line_header_txt"
          data-role="filter-card-icon"
        />
      </Box>
    </Box>
  );
};
