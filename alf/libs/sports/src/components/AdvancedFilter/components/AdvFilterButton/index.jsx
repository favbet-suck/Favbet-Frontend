import { AText, Box, Button } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { BadgeNew } from '../../../../common/AdvFilter/BadgeNew';
import { FilterIcon } from '../../../../common/AdvFilter/FilterIcon';
import {
  advFilterActions,
  useAdvFilterStore,
  useHasAdvFilter
} from '../../../../storeAdvFilter';

import styles from './index.module.css';

const { SET_ADV_FILTER_OPENED } = advFilterActions;

export const AdvFilterButton = ({
  showTitle,
  color = 'btn_quaternary_color_4'
}) => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const isAdvFilterOpened = useAdvFilterStore('isAdvFilterOpened');
  const hasAdvFilter = useHasAdvFilter();
  const { isSportsBookAdvFilterEnabled } = useOtherSettings();

  if (!isSportsBookAdvFilterEnabled || !isLoggedIn) {
    return null;
  }

  if (isAdvFilterOpened) {
    return (
      <Button
        intent="quaternary"
        size="s"
        onClick={() => SET_ADV_FILTER_OPENED(false)}
        iconOnly={true}
        iconLeft={
          <Icon size="s" name="icons/general/action/close" color={color} />
        }
      />
    );
  }

  return (
    <Button
      intent="quaternary"
      size="s"
      onClick={() => SET_ADV_FILTER_OPENED(true)}
      contentClass={styles.buttonContent}
    >
      <Box align="center" gap="s">
        {!hasAdvFilter && <BadgeNew />}
        <FilterIcon color={color} />
      </Box>

      {showTitle && (
        <AText breed="B" color={color} className={styles.decorationText}>
          {t('sportsBook.sportsMenu.advFilter.button')}
        </AText>
      )}
    </Button>
  );
};
