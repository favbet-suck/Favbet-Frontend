import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useHasAdvFilter } from '../../../storeAdvFilter';

import styles from './index.module.css';

export const FilterIcon = ({ color = 'sm_txt_color_1' }) => {
  const hasAdvFilter = useHasAdvFilter();

  return (
    <Box>
      <Icon size="s" name="icons/general/item/filter" color={color} />
      {hasAdvFilter && (
        <Icon
          size="s"
          name="icons/index/counter-general"
          color="accent_color_3"
          className={styles.iconActive}
        />
      )}
    </Box>
  );
};
