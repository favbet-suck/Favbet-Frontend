import { useCallback, useRef, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { Box, Overlay } from '@alf/uikit';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { FILTER_ALL_VALUE, useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { BackHeaderCommon, CategoriesTitle, EmptyState404 } from '../../common';
import { CyberSportCategories } from '../../common/CyberSportCategories';
import { LINE_KEY, MODE } from '../../constants';
import { useCyberSportGetPathParams } from '../../hooks/useCyberSportGetPathParams';
import { useEventsTimeFilter } from '../../hooks/useEventsTimeFilter';
import { useSportsbookStore } from '../../store';
import { CyberSportLine } from './CyberSportLine';

import styles from './index.module.css';

// TODO make one hook to reuse all this stuff
export const CyberSportPreMatchTournamentEventsExtended = ({ id }) => {
  const { t } = useI18n();
  const containerRef = useRef(null);
  const [isCategoriesOpened, setIsCategoriesOpened] = useState(false);
  const toggleCategories = () => setIsCategoriesOpened((prev) => !prev);
  const { activeSport, category, tournament } = useCyberSportGetPathParams();
  const { cyberSport, cyberSportTournament } = useGeneralRoutes();
  const { categoryId, categoryName } = category || {};
  const { sportId } = activeSport;
  const { tournamentName = '', tournamentId } = tournament || {};
  const { config } = useConfig(id);
  const isReady = useSportsbookStore('isTournamentCategoryReady');
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.cybersportTournament;

  const {
    filters,
    isHeadGroupsSortingEnabled,
    activeHeadGroupsAmount,
    isShowStartingSoon
  } = config;
  const { isShowAll, default: defaultFilter, ...filterConfig } = filters;
  const { filter, setFilter } = useEventsTimeFilter({
    initialFilter: {
      [defaultFilter]: defaultFilter
    },
    filterConfig
  });

  useFixScroll('CategoriesDrawer', containerRef, isCategoriesOpened);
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
    <Box direction="column" className={styles.container}>
      <BackHeaderCommon
        arrowBackIcon={
          <Icon
            size="s"
            name="icons/general/nav/back"
            color="line_header_txt"
          />
        }
        Title={() => (
          <CategoriesTitle
            categoryName={categoryName}
            sportName={tournamentName}
            onToggleMenu={toggleCategories}
            isCategoriesOpened={isCategoriesOpened}
          />
        )}
        sportId={categoryId || sportId}
      />
      <Box direction="column" className={styles.container}>
        {isCategoriesOpened && (
          <Overlay
            onClick={toggleCategories}
            classNames={{
              contentClass: styles.overlay
            }}
          >
            <CyberSportCategories
              categoryRoute={cyberSportTournament}
              activeTournamentId={tournamentId}
              categoryId={categoryId}
              ref={containerRef}
            />
          </Overlay>
        )}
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
          isShowEmpty={false}
          isShowFlag={false}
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
          defaultFilter={defaultFilter}
          isShowStartingSoon={isShowStartingSoon}
          filterConfig={filterConfig}
          activeHeadGroupsAmount={activeHeadGroupsAmount}
          filter={filter}
          setFilter={setFilter}
          isDisplayFilter={true}
          isShowFlag={false}
          isShowEmpty={true}
          onDefaultFilterChange={handleDefaultFilterChange}
        />
      </Box>
    </Box>
  );
};
