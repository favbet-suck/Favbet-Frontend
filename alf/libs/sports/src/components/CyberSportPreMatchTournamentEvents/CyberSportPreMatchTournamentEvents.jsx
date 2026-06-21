import { useCallback } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { FILTER_ALL_VALUE, Meta } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { IS_WIDGET } from '@namespace/widget';
import {
  EmptyState404,
  EventsLineHeader,
  EventsLineTitle,
  Filters
} from '../../common';
import { LINE_KEY, MODE } from '../../constants';
import { useCyberSportGetPathParams } from '../../hooks/useCyberSportGetPathParams';
import { useEventsTimeFilter } from '../../hooks/useEventsTimeFilter';
import { useSportsbookStore } from '../../store';
import { CyberSportLine } from './CyberSportLine';

import styles from './index.module.css';

export const CyberSportPreMatchTournamentEvents = ({ id }) => {
  const { config } = useConfig(id);
  const { t, f } = useI18n();
  const {
    filters,
    oddFormats,
    isHeadGroupsSortingEnabled,
    activeHeadGroupsAmount,
    isShowStartingSoon
  } = config;
  const { isShowAll, default: defaultFilter, ...filterConfig } = filters;
  const isReady = useSportsbookStore('isTournamentCategoryReady');
  const { filter, setFilter } = useEventsTimeFilter({
    initialFilter: {
      [defaultFilter]: defaultFilter
    },
    filterConfig
  });
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.cybersportTournament;
  const { activeSport, category, tournament } = useCyberSportGetPathParams();
  const { sportId, sportName } = activeSport;
  const { tournamentId, tournamentName } = tournament || {};
  const { categoryId, categoryName } = category || {};
  const { cyberSport, cyberSportCategory } = useGeneralRoutes();
  const liveLineKey = `${LINE_KEY.CYBERSPORT_LIVE}-${sportId}-${tournamentId}`;
  const preMatchLineKey = `${LINE_KEY.CYBERSPORT_PRE_MATCH}-${sportId}-${tournamentId}`;

  const handleDefaultFilterChange = useCallback(() => {
    setFilter({ [FILTER_ALL_VALUE]: FILTER_ALL_VALUE });
  }, [setFilter]);

  if ((isReady && isEmpty(tournament)) || (isReady && isEmpty(category))) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        linkPath={screenType?.linkPath || cyberSport}
        text={t(screenType?.text) || t('web.sports.noTournament')}
        linkText={
          t(screenType?.linkText) || t('web.sportsbook.cybersport.emptystate')
        }
      />
    );
  }

  return (
    <>
      <Meta
        replacers={[
          sportName,
          categoryName,
          tournamentName,
          f.getDateTime().toFormat('yyyy')
        ]}
      />
      <div className={clsx(!IS_WIDGET && styles.tournamentsContainer)}>
        <EventsLineHeader borderBottom={true}>
          <EventsLineTitle
            backLink={`${cyberSportCategory}/${categoryId}`}
            title={tournamentName}
            sportId={sportId}
            subtitle={categoryName}
            classNames={{
              iconClassName: styles.backIcon,
              subtitleClassName: styles.subtitle
            }}
          />
          <Filters
            filterConfig={filterConfig}
            filterValue={filter}
            isShowStartingSoon={isShowStartingSoon}
            isShowAll={isShowAll}
            oddFormats={oddFormats}
            onSetFilter={setFilter}
          />
        </EventsLineHeader>
        <CyberSportLine
          key={liveLineKey}
          id={id}
          sport={activeSport}
          category={category}
          serviceId={MODE.IN_PLAY}
          tournament={tournament}
          lineKey={liveLineKey}
          isHeadGroupsSortingEnabled={isHeadGroupsSortingEnabled}
          activeHeadGroupsAmount={activeHeadGroupsAmount}
          isDisplayFilter={false}
          isShowFlag={false}
          isShowEmpty={false}
          defaultFilter={defaultFilter}
          onDefaultFilterChange={handleDefaultFilterChange}
        />
        <CyberSportLine
          key={preMatchLineKey}
          id={id}
          sport={activeSport}
          category={category}
          serviceId={MODE.PRE_MATCH}
          tournament={tournament}
          lineKey={preMatchLineKey}
          isHeadGroupsSortingEnabled={isHeadGroupsSortingEnabled}
          isShowAll={isShowAll}
          filterConfig={filterConfig}
          activeHeadGroupsAmount={activeHeadGroupsAmount}
          filter={filter}
          setFilter={setFilter}
          isDisplayFilter={true}
          isShowFlag={false}
          isShowEmpty={true}
          isShowStartingSoon={isShowStartingSoon}
          defaultFilter={defaultFilter}
          onDefaultFilterChange={handleDefaultFilterChange}
        />
      </div>
    </>
  );
};
