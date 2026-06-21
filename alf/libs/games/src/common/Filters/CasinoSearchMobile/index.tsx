import { FC, useState } from 'react';
import { Box, Search } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { MIN_GAMES_SEARCH_QUERY_LENGTH } from '../../../constants';
import { ICasinoSearchMobileProps } from './types';

import styles from './index.module.css';

const CasinoSearchMobile: FC<ICasinoSearchMobileProps> = ({
  onSearch,
  lobbyPageUrl
}) => {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const { gamesSearch } = useGeneralRoutes();
  const { push } = useHistory();

  const handleSearchClick = () => {
    push(`${lobbyPageUrl}${gamesSearch}`);
  };

  return (
    <>
      <Box
        onClick={handleSearchClick}
        className={styles.wrapperMobile}
        data-role="search-button-wrapper"
      >
        <Search
          data-role="c-casinoSearchMobile"
          onSelect={onSearch}
          query={query}
          setQuery={setQuery}
          placeholder={t('web.games.search.placeholder')}
          minQueryLength={MIN_GAMES_SEARCH_QUERY_LENGTH}
          classNames={{
            wrapperClass: styles.searchWrapper,
            resultsClass: styles.list
          }}
          haveToCloseOutsideClick={true}
          usePopover={false}
        />
      </Box>
    </>
  );
};

export default CasinoSearchMobile;
