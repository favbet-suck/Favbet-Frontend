import { lazy, Suspense, useRef, useState } from 'react';
import { Box } from '@alf/uikit';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import NavigationDrawerWrapper from '../../../common/NavigationDrawerWrapper';
import { Loader } from '../../common/Loader';
import { SEARCH_POPUP_TYPE } from '../../constants';
import { SearchPopupType } from '../../types';
import { SearchControls } from './components/SearchControls';

import styles from './index.module.css';

const CasinoSearch = lazy(() =>
  import('../CasinoSearch').then((module) => ({ default: module.CasinoSearch }))
);

const SportsSearch = lazy(() =>
  import('../SportsSearch').then((module) => ({ default: module.SportsSearch }))
);

export const SearchPopup = ({
  onClose,
  openedPopupType,
  onSearchTypeChange,
  casinoConfig
}: {
  onClose: () => void;
  openedPopupType?: SearchPopupType;
  onSearchTypeChange: (type: SearchPopupType) => void;
  casinoConfig: {
    casinoType: CasinoTypeUnion;
  };
}) => {
  const [inputValue, setInputValue] = useState('');
  const [providers, setProviders] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const { t } = useI18n();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <NavigationDrawerWrapper
      onToggle={onClose}
      title={t('casinoGames.searchPopup.title')}
      isOpen={openedPopupType}
      classNames={{
        wrapperClassName: styles.drawerWrapper,
        bodyClassName: styles.drawerBody,
        headerClassName: styles.drawerHeader,
        titleClassName: styles.drawerTitle
      }}
    >
      <Box direction="column" flexGrow={1} className={styles.popupContent}>
        <SearchControls
          openedPopupType={openedPopupType}
          onSearchTypeChange={onSearchTypeChange}
          inputValue={inputValue}
          setInputValue={setInputValue}
          providers={providers}
          categories={categories}
          setProviders={setProviders}
          setCategories={setCategories}
          casinoConfig={casinoConfig}
        />
        <Suspense fallback={<Loader />}>
          <Box ref={scrollContainerRef} className={styles.resultContent}>
            {openedPopupType === SEARCH_POPUP_TYPE.CASINO_SEARCH_POPUP ? (
              <CasinoSearch
                onClose={onClose}
                config={casinoConfig}
                searchQuery={inputValue}
                providers={providers}
                categories={categories}
                setProviders={setProviders}
                setCategories={setCategories}
                isSearchModal={true}
                scrollContainerRef={scrollContainerRef}
              />
            ) : (
              <SportsSearch searchQuery={inputValue} onClose={onClose} />
            )}
          </Box>
        </Suspense>
      </Box>
    </NavigationDrawerWrapper>
  );
};
