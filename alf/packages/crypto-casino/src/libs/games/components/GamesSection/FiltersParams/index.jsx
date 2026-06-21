import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useProvidersData } from '@namespace/games/src';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { FILTER_TYPES } from '../../../../../components/SearchPopup/constants';
import { useGetCategoriesList } from '../../../hooks';

import styles from './index.module.css';

export const FiltersParams = ({
  categories,
  providers,
  handleClearAll,
  handleDeleteParam,
  config
}) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  const { categoriesById } = useGetCategoriesList(config);
  const providersData = useProvidersData();

  const filterGroups = [
    {
      type: FILTER_TYPES.PROVIDER,
      items: providers,
      label: t('casinoGames.searchPopup.providers.label'),
      getName: (id) => providersData[id]?.providerName
    },
    {
      type: FILTER_TYPES.CATEGORIES,
      items: categories,
      label: t('casinoGames.searchPopup.categories.label'),
      getName: (id) => categoriesById[id]?.label
    }
  ].filter(({ items }) => items.length > 0);

  if (!isDesktop || !filterGroups.length) {
    return null;
  }

  return (
    <Box align="center" className={styles.root}>
      <Box gap="m" align="center" className={styles.container}>
        {filterGroups.map(({ type, items, label, getName }) => (
          <Box key={type} gap="s" align="center" className={styles.filterGroup}>
            <AText
              color="input_txt_placeholder"
              size="m"
              className={styles.label}
            >
              {label}:
            </AText>
            <Box gap="xs" className={styles.tagsContainer}>
              {items.map((id) => (
                <Box
                  key={id}
                  gap="s"
                  align="center"
                  className={styles.tag}
                  onClick={() => handleDeleteParam(type, id)}
                >
                  <AText
                    size="m"
                    color="txt_color_2"
                    className={`${styles.contentInside} ${styles.tagText}`}
                  >
                    {getName(id)}
                  </AText>
                  <Icon
                    name="icons/general/action/close"
                    size="xs"
                    color="txt_color_1"
                    className={styles.contentInside}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
      <Box flex="1" justify="end" className={styles.clearAllWrapper}>
        <Button actionType="color2" size="s" onClick={handleClearAll}>
          {t('casinoGames.searchPopup.clearAll')}
        </Button>
      </Box>
    </Box>
  );
};
