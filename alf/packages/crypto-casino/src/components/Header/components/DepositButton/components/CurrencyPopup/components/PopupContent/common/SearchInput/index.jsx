import { Input } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const SearchInput = ({ value, onChange, t }) => {
  return (
    <Input
      type="text"
      name="currencySearchInput"
      className={styles.searchInput}
      onChange={(e) => onChange(e.target.value)}
      placeholder={t('web.wallet_selector.input.search.placeholder')}
      iconLeft={
        <Icon
          name="icons/general/state/search"
          size="m"
          color="input_txt_placeholder"
        />
      }
      value={value}
      maxLength={50}
      min={0}
      size="s"
      autoComplete="nope"
    />
  );
};
