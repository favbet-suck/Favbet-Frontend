import { map, path } from 'ramda';
import { getHash } from '../../../api/getHash';
import { getHeadGroups } from '../../../api/getHeadGroups';
import { getSports, GetSportsParams } from '../../../api/getSports';
import { MODE } from '../../../constants';
import { ALL_SERVICE_IDS } from '../../constants';
import {
  normalizeHeadGroups,
  normalizeHeadGroupsBySportId,
  normalizeSports
} from '../../normalizers';
import { useSportsbookStore } from '../../store';

const { setState } = useSportsbookStore;

type FetchSportsBookDataActionArgs = Omit<GetSportsParams, 'serviceId'>;

export const fetchSportsBookDataAction = async ({
  lang,
  timeRange,
  ...rest
}: FetchSportsBookDataActionArgs) => {
  const [hashesResponse, sportsResponse, headGroupsResponse] =
    await Promise.all([
      Promise.all(map(getHash, ALL_SERVICE_IDS)),
      Promise.all(
        ALL_SERVICE_IDS.map((serviceId) =>
          getSports({
            ...rest,
            serviceId,
            lang,
            timeRange:
              serviceId === MODE.PRE_MATCH && timeRange ? timeRange : undefined
          })
        )
      ),
      getHeadGroups({
        serviceIds: ALL_SERVICE_IDS,
        lang
      })
    ]);

  const hash = hashesResponse.map(
    path<string>(['result', 'hash', 0, 'operator_hash'])
  ) as [string?, string?];

  const sports = ALL_SERVICE_IDS.map((serviceId, i) => ({
    serviceId,
    sports: sportsResponse[i]
  }));

  const headGroups = normalizeHeadGroups(headGroupsResponse);

  setState((state) => ({
    sportsBookHash: hash,
    headGroups: { ...state.headGroups, ...headGroups },
    headGroupsBySportId: {
      ...state.headGroupsBySportId,
      ...normalizeHeadGroupsBySportId(headGroups)
    },
    isHeadGroupsLoaded: true,
    headGroupsDataLanguage: lang,
    sportDataState: {
      isLoaded: true,
      lang,
      dataCachingTime: Date.now()
    },
    sports: {
      ...state.sports,
      ...normalizeSports(sports)
    }
  }));
};
