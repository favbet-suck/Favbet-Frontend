import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { path, pathOr } from 'ramda';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory, useMatchPath } from '@namespace/router';
import {
  MODE,
  PreMatchSportsBookWrapper,
  SPORT_IDS,
  useGetFilterParams,
  useGetPathParams
} from '@namespace/sports';
import { useSportsbookStore } from '@namespace/sports/src/store';
import { HorizontalRule } from '../../common/HorizontalRule';
import { ItemsWrapper } from '../../common/ItemsWrapper';
import { NavItem } from '../../common/NavItem';
import FavoritesLink from './components/FavoritesLink';
import { MenuListSkelet } from './components/MenuListSkelet';
import SportItem from './components/SportItem';
import { SportsSearch } from './components/SportsSearch';

export const SportsMenuSidebar = () => {
  const {
    preMatchFilter,
    preMatchFavorites,
    preMatchSport,
    results,
    liveSport,
    liveSportAll,
    cyberSport
  } = useGeneralRoutes();
  const { t } = useI18n();
  const { push } = useHistory();

  const { sportSlug } = useGetPathParams(MODE.PRE_MATCH, false);

  const { sportSlugs } = useGetFilterParams(preMatchFilter);

  const sports = useSportsbookStore(path(['sports', MODE.PRE_MATCH]));
  const favoritesSports = useSportsbookStore(
    pathOr([], ['favorites', 'sports'])
  );

  const sportIds = useMemo(
    () =>
      sports
        ?.filter((i) =>
          (sportSlug ? [sportSlug] : sportSlugs)?.includes(i.sportSlug)
        )
        .map(({ sportId }) => sportId),
    [sportSlugs, sportSlug, sports]
  );

  const items = useMemo(
    () =>
      favoritesSports.length
        ? sports
            ?.map((sport) => ({
              ...sport,
              isPinned: favoritesSports.includes(sport.sportId)
            }))
            .sort((a, b) => b.isPinned - a.isPinned)
        : sports,
    [sports, favoritesSports]
  );

  const isResultPage = !isEmpty(
    useMatchPath([results], {
      isReturnFullMatch: true
    })
  );

  const isLiveSport = !isEmpty(
    useMatchPath([liveSport], { isReturnFullMatch: true, catchAll: true })
  );

  const isCyberSport = !isEmpty(
    useMatchPath([cyberSport], { isReturnFullMatch: true, catchAll: true })
  );

  return (
    <>
      <PreMatchSportsBookWrapper />
      <Box direction="column">
        <SportsSearch />
        <ItemsWrapper isMobileMenu={true}>
          <FavoritesLink
            to={preMatchFavorites}
            title={t('sportsbook.favorites')}
          />
          <NavItem
            onClick={() => push(liveSportAll)}
            logo="/minio/mobile-nav-menu/live.svg"
            label={t('web.mobileNavMenu.title.live')}
            isActive={isLiveSport}
          />
          <NavItem
            onClick={() => push(results)}
            logo="/minio/mobile-nav-menu/result.svg"
            label={t('web.mobileNavMenu.title.result')}
            isActive={isResultPage}
          />
          <HorizontalRule isSportMenu={true} />
          {!items?.length && <MenuListSkelet />}
          {items?.length &&
            items.map((sport) => {
              const { sportId } = sport;
              const isActiveSport =
                (!isLiveSport && sportIds.includes(sportId)) ||
                (isCyberSport && sportId === SPORT_IDS.CYBERSPORT);

              return (
                <SportItem
                  key={`sportItem-${sportId}`}
                  sport={sport}
                  basePath={preMatchSport}
                  isActive={isActiveSport}
                  showPinIcon={true}
                />
              );
            })}
        </ItemsWrapper>
      </Box>
    </>
  );
};
