import { SPORT_IDS } from '../../../../../../constants';
import type {
  ByResultTypeNode,
  ResultTypeId,
  SportId
} from '../../../../../types';
import type { TotalBuilder } from '../../types';
import { buildBasketballTotal } from './buildTotal/buildBasketballTotal';
import { buildSoccerTotal } from './buildTotal/buildSoccerTotal';
import { buildVolleyballTotal } from './buildTotal/buildVolleyballTotal';

export const TOTAL_BUILDERS_BY_SPORT_ID: Record<SportId, TotalBuilder> = {
  [SPORT_IDS.SOCCER]: buildSoccerTotal,
  [SPORT_IDS.BASKETBALL]: buildBasketballTotal,
  [SPORT_IDS.VOLLEYBALL]: buildVolleyballTotal
};

export const buildEventTotalResult = (
  scores: Record<string, number> | null,
  sportId: SportId,
  byResultType: ByResultTypeNode[],
  resultTypeId: ResultTypeId
) =>
  TOTAL_BUILDERS_BY_SPORT_ID[sportId] && scores
    ? TOTAL_BUILDERS_BY_SPORT_ID[sportId](scores, byResultType, resultTypeId)
    : null;
