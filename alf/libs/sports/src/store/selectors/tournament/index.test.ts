import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockTournamentA } from '../../mocks/tournaments';
import { selectTournamentById } from './index';

describe('selectTournamentById', () => {
  const serviceId = MODE.PRE_MATCH;

  it('should return null if no tournament', () => {
    const selector = selectTournamentById(3, serviceId);

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });

  it('should return selected tournament by id', () => {
    const selector = selectTournamentById(
      MockTournamentA.tournamentId,
      serviceId
    );

    const result = selector(MockStore);

    expect(result).toEqual(MockTournamentA);
  });
});
