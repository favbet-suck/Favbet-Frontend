import { MockStore } from '../../../../mocks';
import { MockEventA, MockEventB } from '../../../../mocks/event';
import { MockTournamentA } from '../../../../mocks/tournaments';
import { selectEventsIdsByLineKey } from './index';

describe('selectEventsIdsByLineKey', () => {
  const lineKey = 'popularBets-85';

  it('returns grouped events if tournamentsIds is empty', () => {
    const selector = selectEventsIdsByLineKey(lineKey, []);

    const result = selector(MockStore);

    expect(result).toEqual([
      [MockEventA.eventId, MockEventB.eventId],
      [MockEventB.eventId]
    ]);
  });

  it('returns events by specific tournament Ids when provided', () => {
    const selector = selectEventsIdsByLineKey(lineKey, [
      MockTournamentA.tournamentId
    ]);

    const result = selector(MockStore);

    expect(result).toEqual([[MockEventA.eventId, MockEventB.eventId]]);
  });

  it('returns an empty array if no tournament Ids match', () => {
    const selector = selectEventsIdsByLineKey(lineKey, [3]);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('handles undefined eventsToShowByLineKey if line key not exist', () => {
    const selector = selectEventsIdsByLineKey('test', [
      MockTournamentA.tournamentId
    ]);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });
});
