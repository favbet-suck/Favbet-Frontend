import { useEffect, useRef, useState } from 'react';
import { AText, Box, Input } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  useCategory,
  useGetFeedName,
  useGetLobbyCategoryGames,
  useSearchGames
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { GAMES_LIST_PAGE_SIZE } from '../../../../constants';
import { GamesSection } from '../../../GamesSection';
import { SearchGamesResultContent } from './components/SearchGamesResultContent';

import styles from './index.module.css';

export const Content = ({ casinoType, config, onToggle }) => {
  const { t } = useI18n();
  const otherSettings = useOtherSettings();
  const { casinoSearchBottomCategory = {} } = otherSettings;
  const casinoSearchBottomCategoryName = casinoSearchBottomCategory[casinoType];
  const [searchQuery, setSearchQuery] = useState('');
  const feedName = useGetFeedName(casinoType);
  const bottomCategory = useCategory(
    casinoSearchBottomCategoryName,
    feedName,
    casinoType
  );

  const bottomCategoryGames = useGetLobbyCategoryGames(
    casinoSearchBottomCategoryName,
    feedName,
    casinoType
  );
  const { isDesktop } = useDeviceStore();

  const onSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const { gamesResult, debouncedQuery, loadGames, isLoading } = useSearchGames({
    feedName,
    query: searchQuery,
    pageSize: GAMES_LIST_PAGE_SIZE
  });

  const containerRef = useRef(null);
  const [isScrolledDown, setIsScrolledDown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (container) {
        setIsScrolledDown(container.scrollTop > 0);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
    return null;
  }, [containerRef.current]);

  useEffect(() => {
    if (containerRef.current && isScrolledDown && searchQuery.length > 2) {
      containerRef.current.scrollTop = 0;
    }
  }, [searchQuery]);
  return (
    <Box flex="1" direction="column" className={styles.general}>
      <Box direction="column" className={styles.searchPopupWrapper}>
        <Input
          size="s"
          type="text"
          value={searchQuery}
          onChange={onSearch}
          className={styles.input}
          placeholder={t('casinoGames.searchPopup.input.placeholder')}
          iconLeft={
            <Icon
              name="icons/general/state/search"
              size="m"
              color="input_txt_placeholder"
            />
          }
        />
        <Box top="xs" />
        <AText breed="R" size="s" color="input_help_txt">
          {t('casinoGames.searchPopup.input.hint')}
        </AText>
      </Box>
      <Box
        direction="column"
        className={styles.gamesWrapper}
        ref={containerRef}
      >
        {debouncedQuery.length > 2 && (
          <SearchGamesResultContent
            gamesResult={gamesResult}
            loadGames={loadGames}
            isLoading={isLoading}
            config={config}
            debouncedQuery={debouncedQuery}
            onToggle={onToggle}
          />
        )}
        {casinoSearchBottomCategoryName && !!bottomCategoryGames?.length && (
          <GamesSection
            onGameClick={onToggle}
            config={config}
            title={t(bottomCategory?.title)}
            games={bottomCategoryGames}
            viewAll={null}
            kind={isDesktop ? 2 : 4}
            isHideLastGamesColumn={isDesktop}
            horizontalScrollDisabled={true}
            classNames={{
              cardItemClassName: styles.cardItemClassName,
              sectionClassName: styles.sectionClassName,
              gamesListClassName: styles.gamesListClassName,
              headerTitleWrapperClassName: styles.headerTitleWrapperClassName
            }}
          />
        )}
      </Box>
    </Box>
  );
};
