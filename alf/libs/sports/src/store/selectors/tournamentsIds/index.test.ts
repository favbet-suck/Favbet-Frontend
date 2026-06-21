import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockTournamentIds } from '../../mocks/tournaments';
import type { ServiceId } from '../../types';
import { selectTournamentsIds } from './index';

describe('selectTournamentsIds', () => {
  it('should return empty array when no tournaments', () => {
    const selector = selectTournamentsIds(2 as ServiceId);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return tournaments ids with correct service id', () => {
    const selector = selectTournamentsIds(MODE.PRE_MATCH);

    const result = selector(MockStore);

    expect(result).toEqual(MockTournamentIds);
  });
});
