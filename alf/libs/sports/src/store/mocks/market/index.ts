import type { Market } from '../../types';
import { MockEventA } from '../event';

export const MockMarketA: Market = {
  eventId: MockEventA.eventId,
  increasedOdds: 'no',
  marketHasParam: false,
  marketId: 1,
  marketName: '1 X 2',
  marketOrder: '00500001000100000000',
  marketSuspend: false,
  marketTemplateId: 1,
  marketTemplateViewId: 2,
  marketTemplateViewSchema: null,
  marketTemplateWeigh: 5,
  outcomeIds: [1, 2, 3],
  resultTypeId: 1,
  resultTypeName: 'Full Time',
  resultTypeShortName: 'FT',
  resultTypeWeigh: 1,
  serviceId: 0,
  sportId: 1
};
