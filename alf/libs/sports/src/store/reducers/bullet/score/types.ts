import type {
  ByResultTypeNode,
  EventSetScore,
  EventUndoScore,
  ScopeDataNode,
  SportId,
  SportsBook
} from '../../../types';

export type ScorePartialState = Pick<SportsBook, 'events' | 'prevLineScore'>;

export type UpdateScoreHandler = (
  state: ScorePartialState,
  eventData: EventSetScore & EventUndoScore
) => ScorePartialState;

export type ScoreGetter = (
  resultByTypeData: ByResultTypeNode[],
  resultTotalData: ScopeDataNode[],
  firstPlayerNumber: number,
  secondPlayerNumber: number
) => Record<string, number>;

export type TotalBuilder = (
  scores: Record<string, number>,
  byResultType: ByResultTypeNode[],
  resultTypeId?: SportId
) => string | null | undefined;
