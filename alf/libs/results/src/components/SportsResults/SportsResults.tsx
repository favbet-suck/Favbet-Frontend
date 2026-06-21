import {
  ComponentType,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';
import { matchPath } from 'react-router';
import { Box, Button } from '@alf/uikit';
import {
  useComponentConfig,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import { EmptyState404 } from '@namespace/sports';
import Filters from '../../common/Filters';
import { List } from '../../common/List';
import { resultsActions, useResultsStore } from '../../store';
import { Option } from '../../store/types';
import { SportsResultsSkeleton } from './SportsResultsSkeleton';

import styles from './index.module.css';

const {
  GET_SPORTS_NAME,
  GET_CATEGORIES,
  GET_SPORT_RESULTS,
  GET_TOURNAMENTS,
  SET_CURRENT_PAGE,
  RESET_SPORT
} = resultsActions;

type Link = ComponentType<{
  to: string;
  className?: string;
  children?: ReactNode;
}>;

type SportsResultsProps = {
  classNames?: {
    filterClassNames?: {
      filtersContainer?: string;
      datePickerWrapper?: string;
      datePickerClassName?: string;
    };
    listClassNames?: {
      column1Class?: string;
      column2Class?: string;
      eventDetailsClass?: string;
      wrapperClass?: string;
    };
  };
};

const SportsResults = ({ classNames = {} }: SportsResultsProps) => {
  const { results } = useGeneralRoutes();
  const {
    isShowCategoryName = true,
    isShowTournamentName = true,
    excludedCategories = []
  } = useComponentConfig();
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.results;
  const { filterClassNames = {}, listClassNames = {} } = classNames;
  const { t, f, language: lang } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const [date, setDate] = useState(
    f.getDateTime().toLocal().toFormat(DATE_FORMATS_TYPES.API)
  );
  const { pathname } = useLocation();
  const isExactResultsPage = matchPath({ path: results, end: true }, pathname);
  const isResultsPage = matchPath({ path: results, end: false }, pathname);

  useEffect(() => {
    setDate(f.getDateTime().toLocal().toFormat(DATE_FORMATS_TYPES.API));
    SET_CURRENT_PAGE(0);
    RESET_SPORT();
  }, [DATE_FORMATS_TYPES.API, f]);

  const {
    sportsName,
    categoriesName,
    tournamentsName,
    processing,
    currentPage,
    hasNextPage,
    sportEventResult: events
  } = useResultsStore([
    'sportsName',
    'categoriesName',
    'tournamentsName',
    'processing',
    'currentPage',
    'hasNextPage',
    'sportEventResult'
  ]);

  const sportsNames = useMemo(
    () => [
      { name: t('results.filters.allSports'), id: 0 },
      ...(sportsName || [])
    ],
    [sportsName, t]
  );
  const [sport, setSport] = useState(sportsNames[0] || sportsNames[1]);
  const tzDiff = f.getDateTime().offset * 60;

  useEffect(() => {
    if (date) {
      GET_SPORTS_NAME(date, tzDiff);
    }
  }, [date, lang, tzDiff]);

  const categories = useMemo(
    () => [
      { name: t('results.filters.category'), id: 0 },
      ...(categoriesName || [])
    ],
    [categoriesName, t]
  );

  useEffect(() => {
    GET_CATEGORIES(date, sport.id, tzDiff);
  }, [date, sport.id, tzDiff]);

  const [category, setCategory] = useState(categories[0]);
  const tournaments = useMemo(
    () => [
      { name: t('results.filters.allTournaments'), id: 0 },
      ...(tournamentsName || [])
    ],
    [t, tournamentsName]
  );

  useEffect(() => {
    GET_TOURNAMENTS(date, category.id, tzDiff);
  }, [category.id, date, tzDiff]);

  const [tournament, setTournament] = useState(tournaments[0]);

  useEffect(() => {
    if (date) {
      GET_SPORT_RESULTS({
        id: sport.id,
        tzDiff,
        date,
        page: currentPage,
        categoryId: category.id,
        tournamentId: tournament.id
      });
    }
  }, [
    lang,
    date,
    sport.id,
    tournament.id,
    category.id,
    isShowCategoryName,
    isShowTournamentName,
    currentPage,
    tzDiff
  ]);

  useEffect(() => {
    const isInCategories = Boolean(
      categories.find(({ id: catId }) => catId === category.id)
    );

    if (!isInCategories) {
      setCategory(categories[0] || {});
      setTournament(tournaments[0] || {});
      SET_CURRENT_PAGE(0);
    }
  }, [date, category.id, categories, tournaments]);

  const onSetDate = useCallback(
    (data: string) => {
      setSport(sportsNames[0]);
      setCategory(categories[0]);
      setTournament(tournaments[0]);
      SET_CURRENT_PAGE(0);
      setDate(data);
    },
    [sportsNames, categories, tournaments]
  );

  const handleSportChange = useCallback(
    (newSport: Option) => {
      // update 3 filters in one place to prevent several GET_SPORT_RESULTS calls
      setSport(newSport);
      setCategory(categories[0]);
      setTournament(tournaments[0]);
      SET_CURRENT_PAGE(0);
      RESET_SPORT();
    },
    [categories, tournaments]
  );

  const filteredCategories = useMemo(
    () => categories.filter(({ id: cId }) => !excludedCategories.includes(cId)),
    [excludedCategories, categories]
  );
  const showMore = useCallback(() => {
    SET_CURRENT_PAGE(currentPage);
  }, [currentPage]);

  const emptyState = processing ? (
    <SportsResultsSkeleton />
  ) : (
    <EmptyState404
      imageType={screenType?.images}
      text={t(screenType?.text) || t('results.emptyState')}
      Link={LocalizedLink as Link}
      linkText={t(screenType?.linkText) || ''}
    />
  );
  const onCategoryChange = useCallback(
    (props: Option) => {
      SET_CURRENT_PAGE(0);
      setTournament(tournaments[0]);
      setCategory(props);
    },
    [tournaments]
  );

  const onTournamentChange = useCallback((props: Option) => {
    SET_CURRENT_PAGE(0);
    setTournament(props);
  }, []);

  if (!isResultsPage) {
    return null;
  }

  if (!isExactResultsPage) {
    return emptyState;
  }

  return (
    <Box padding="0 s s s" direction="column" className={styles.container}>
      <Filters
        date={date}
        sportsNames={sportsNames}
        sport={sport}
        category={category}
        categories={filteredCategories}
        tournament={tournament}
        tournaments={tournaments}
        onDateChange={onSetDate}
        onSportChange={handleSportChange}
        onCategoryChange={onCategoryChange}
        onTournamentChange={onTournamentChange}
        filterClassNames={filterClassNames}
      />
      {events.length === 0 ? (
        emptyState
      ) : (
        <>
          <Box>
            <List
              events={events}
              shouldShowSport={true}
              isShowCategoryName={isShowCategoryName}
              listClassNames={listClassNames}
            />
          </Box>
          {hasNextPage && (
            <Box justify="center" className={styles.showMoreContainer}>
              <Button
                data-role="results-show-more"
                className={styles.showMore}
                intent="quaternary"
                onClick={showMore}
                size="m"
                actionType="color3"
                processing={processing}
              >
                {t('results.showMore')}
              </Button>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default SportsResults;
