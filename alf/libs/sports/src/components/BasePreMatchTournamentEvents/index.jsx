import { isEmpty } from 'lodash-es';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms/src';
import { Meta } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BasePreMatchEvents, EmptyState404 } from '../../common';
import { LINE_KEY, MODE } from '../../constants';
import { useGetPathParams } from '../../hooks/useGetPathParams';
import { useCategory, useSportsbookStore, useTournament } from '../../store';

export const BasePreMatchTournamentEvents = ({ EventsLineHeaderComponent }) => {
  const { home } = useGeneralRoutes();
  const { t, f } = useI18n();
  const { sportSlug, isSportLoaded, activeSport, tournamentId, tournament } =
    useGetPathParams(MODE.PRE_MATCH);
  const isReady = useSportsbookStore('isTournamentCategoryReady');
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.tournament;
  const { categoryId, tournamentName } = useTournament(
    tournamentId,
    MODE.PRE_MATCH
  );

  const category = useCategory(categoryId, MODE.PRE_MATCH);

  if (
    (isReady && isEmpty(tournament)) ||
    (isReady && isEmpty(category)) ||
    (isSportLoaded && !activeSport && sportSlug) ||
    (!tournamentId && !window.IS_SSR)
  ) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        text={t(screenType?.text) || t('web.sports.noTournament')}
        linkPath={screenType?.linkPath || home}
        linkText={t(screenType?.linkText) || t('home')}
      />
    );
  }

  return (
    <>
      <Meta
        replacers={[
          activeSport?.sportName,
          category?.categoryName,
          tournamentName,
          f.getDateTime().toFormat('yyyy')
        ]}
      />
      <BasePreMatchEvents
        activeSport={activeSport}
        tournamentsIds={tournamentId ? [tournamentId] : []}
        tournamentName={tournamentName}
        categories={category ? [category] : []}
        key={sportSlug}
        lineKey={`${LINE_KEY.PRE_MATCH}-${tournamentId}`}
        isReady={isReady}
        EventsLineHeaderComponent={EventsLineHeaderComponent}
      />
    </>
  );
};
