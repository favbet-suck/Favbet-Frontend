import { MockStore } from '../../../../mocks';
import { MockEventA } from '../../../../mocks/event';
import { MockTournamentA } from '../../../../mocks/tournaments';
import { selectTopEventFields, selectTopPreMatchEventFields } from './index';

describe('selectTopPreMatchEventFields', () => {
  it('should return null if no selected top pre match event in list', () => {
    const selector = selectTopPreMatchEventFields(111, ['eventId', 'sportId']);

    const result = selector(MockStore);

    expect(result).toBeNull();
  });

  it('should return event data with pre-defined fields', () => {
    const selector = selectTopPreMatchEventFields(MockEventA.eventId, [
      'eventId',
      'tournamentId'
    ]);

    const result = selector(MockStore);

    expect(result).toStrictEqual({
      eventId: MockEventA.eventId,
      tournamentId: MockTournamentA.tournamentId
    });
  });
});

describe('selectTopEventFields', () => {
  it('should return null if no selected top event in list', () => {
    const selector = selectTopEventFields(112, ['eventId', 'sportId']);

    const result = selector(MockStore);

    expect(result).toBeNull();
  });

  it('should return null if no selected top event in list', () => {
    const selector = selectTopEventFields(MockEventA.eventId, [
      'eventId',
      'tournamentId'
    ]);

    const result = selector(MockStore);

    expect(result).toStrictEqual({
      eventId: MockEventA.eventId,
      tournamentId: MockTournamentA.tournamentId
    });
  });
});
