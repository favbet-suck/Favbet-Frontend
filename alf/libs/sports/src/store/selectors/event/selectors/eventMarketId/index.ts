import { isEmpty } from 'lodash-es';
import { pathOr } from 'ramda';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { getMinMarketIds } from '../../../../../utils';
import { createSbSelector, useSportsbookSelector } from '../../../../store';
import type {
  EventId,
  LineKey,
  MarketId,
  MarketTemplateId,
  ResultTypeId
} from '../../../../types';

export const selectEventMarketId = (
  lineKey: LineKey,
  eventId: EventId,
  headGroupResultTypeId: ResultTypeId,
  headGroupMarketTemplateId: MarketTemplateId
) =>
  createSbSelector(
    [
      pathOr<MarketId[]>([], ['lines', lineKey, 'eventsMarketsIds', eventId]),
      (state) => state.outcomes,
      (state) => state.markets
    ],
    (eventMarketsIds, outcomes, markets) => {
      if (eventId && !isEmpty(eventMarketsIds)) {
        try {
          const selectedHeadMarkets = eventMarketsIds
            .map((marketId) => markets[marketId])
            .filter(Boolean)
            .filter(
              ({ marketTemplateId, resultTypeId }) =>
                marketTemplateId === headGroupMarketTemplateId &&
                resultTypeId === headGroupResultTypeId
            );
          const sortedMarketIds = getMinMarketIds(
            selectedHeadMarkets,
            outcomes
          );

          return sortedMarketIds[0];
        } catch (e) {
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-expect-error
          // TODO: fix ts logging
          logAction(e, LOG_ACTIONS.EVENT_BODY_MARKETS);
        }
      }
      return null;
    }
  );

export const useEventMarketId = ({
  resultTypeId,
  marketTemplateId,
  eventId,
  lineKey
}: {
  resultTypeId: ResultTypeId;
  marketTemplateId: MarketTemplateId;
  eventId: EventId;
  lineKey: LineKey;
}): MarketId =>
  useSportsbookSelector(selectEventMarketId, [
    lineKey,
    eventId,
    resultTypeId,
    marketTemplateId
  ]);
