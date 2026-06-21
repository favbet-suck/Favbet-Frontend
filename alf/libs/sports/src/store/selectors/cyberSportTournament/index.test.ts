import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockTournamentA } from '../../mocks/tournaments';
import { selectCyberSportTournament } from './index';

describe('selectCyberSportTournament', () => {
  it('should return null if tournament by id does not exist', () => {
    const selector = selectCyberSportTournament(111);

    const result = selector(MockStore);

    expect(result).toBeNull();
  });

  it('should return not merged tournament data if store has only one tournament by service id', () => {
    const selector = selectCyberSportTournament(MockTournamentA.tournamentId);

    const result = selector(MockStore);

    expect(result).toStrictEqual({
      ...MockTournamentA,
      eventCount: MockTournamentA.eventCount
    });
  });

  it('should return merged tournament data by id from two modes', () => {
    const selector = selectCyberSportTournament(MockTournamentA.tournamentId);

    MockStore.tournaments[MODE.IN_PLAY].data = {
      [MockTournamentA.tournamentId]: MockTournamentA
    };
    const result = selector(MockStore);

    expect(result).toStrictEqual({
      ...MockTournamentA,
      eventCount: MockTournamentA.eventCount * 2
    });
  });
});
