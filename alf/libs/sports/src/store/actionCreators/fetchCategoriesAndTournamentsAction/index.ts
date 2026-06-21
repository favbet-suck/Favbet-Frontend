import { lensPath, lensProp, mergeDeepLeft, pipe, set } from 'ramda';
import { getCategories } from '../../../api/getCategories';
import { getTournaments } from '../../../api/getTournaments';
import type {
  GetCategoriesTournamentsArgs,
  UnparsedCategory,
  UnparsedTournament
} from '../../../api/types';
import { ALL_SERVICE_IDS } from '../../constants';
import {
  categoriesIdsByServiceId,
  normalizeCategories,
  normalizeTournaments,
  tournamentsIdsByServiceId,
  type UnparsedCategoriesData,
  type UnparsedTournamentsData
} from '../../normalizers';
import { useSportsbookStore } from '../../store';
import type { SportId } from '../../types';

const { getState, setState } = useSportsbookStore;

type FetchCategoriesAndTournamentsArgs = Omit<
  GetCategoriesTournamentsArgs,
  'serviceId'
> & {
  sportId: SportId;
};

type FetchParams = { sportId: SportId } | { sportIds: SportId[] };

type DataFetcher<FP extends FetchParams> = (
  args: GetCategoriesTournamentsArgs & FP
) => FP extends { sportIds: SportId[] }
  ? Promise<UnparsedCategory[]>
  : Promise<UnparsedTournament[]>;

export const fetchCategoriesAndTournamentsAction = async ({
  lang,
  sportId,
  ...apiParams
}: FetchCategoriesAndTournamentsArgs) => {
  const { categoriesBySportId } = getState();

  const {
    normalizedCategories: normalizedLoadedCategories,
    lang: normalizedLoadedCategoriesLang
  } = categoriesBySportId[sportId] || {};

  if (!normalizedLoadedCategories || lang !== normalizedLoadedCategoriesLang) {
    setState({ isTournamentCategoryReady: false });

    const fetchServiceData = <
      FP extends FetchParams,
      DK extends 'categories' | 'tournaments'
    >(
      dataFetcher: DataFetcher<FP>,
      dataKey: DK,
      fetchParams: FP
    ) =>
      ALL_SERVICE_IDS.map(async (serviceId) => {
        const data = await dataFetcher({
          ...fetchParams,
          ...apiParams,
          serviceId,
          lang
        });

        return {
          serviceId,
          [dataKey]: data
        };
      });

    const loadingCategoriesPromise = Promise.all(
      fetchServiceData(getCategories, 'categories', {
        sportIds: [sportId]
      })
    );
    const loadingTournamentsPromise = Promise.all(
      fetchServiceData(getTournaments, 'tournaments', {
        sportId
      })
    );

    const [categories, tournaments] = (await Promise.all([
      loadingCategoriesPromise,
      loadingTournamentsPromise
    ])) as unknown as [UnparsedCategoriesData[], UnparsedTournamentsData[]];

    const normalizedCategories = normalizeCategories(categories);
    const normalizedTournaments = normalizeTournaments(tournaments);

    const catIdsByServiceIds = categoriesIdsByServiceId(
      normalizedCategories,
      ALL_SERVICE_IDS
    );
    const tourIdsByServiceId = tournamentsIdsByServiceId(normalizedTournaments);

    setState((state) => ({
      isTournamentCategoryReady: true,
      categories: normalizedCategories,
      categoriesIdsBySportId: mergeDeepLeft(
        { [sportId]: catIdsByServiceIds },
        state.categoriesIdsBySportId
      ),
      categoriesBySportId: mergeDeepLeft(
        { [sportId]: { normalizedCategories, lang } },
        state.categoriesBySportId
      ),
      categoriesAndTournamentsDataState: {
        ...state.categoriesAndTournamentsDataState,
        [sportId]: {
          isLoaded: true,
          lang,
          dataCachingTime: Date.now()
        }
      },
      tournaments: mergeDeepLeft(normalizedTournaments, state.tournaments),
      tournamentsIdsBySportId: mergeDeepLeft(
        { [sportId]: tourIdsByServiceId },
        state.tournamentsIdsBySportId
      )
    }));
  } else {
    const { tournamentsIdsBySportId } = getState();

    setState(
      pipe(
        set(lensProp('categories'), normalizedLoadedCategories),
        set(
          lensPath(['tournaments', 0, 'ids']),
          tournamentsIdsBySportId[sportId]?.[0] ?? []
        ),
        set(
          lensPath(['tournaments', 1, 'ids']),
          tournamentsIdsBySportId[sportId]?.[1] ?? []
        )
      )
    );
  }
};
