import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockTournamentA } from '../../mocks/tournaments';
import type { ServiceId } from '../../types';
import { selectTournamentsByIds } from './index';

describe('selectTournamentsByIds', () => {
  const serviceId = MODE.PRE_MATCH;

  it('should return empty array when no tournaments', () => {
    const selector = selectTournamentsByIds([10], serviceId);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return empty array when service id does not exist', () => {
    const selector = selectTournamentsByIds(
      [MockTournamentA.categoryId],
      2 as ServiceId
    );

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return tournaments by category id', () => {
    const selector = selectTournamentsByIds(
      [MockTournamentA.categoryId],
      serviceId
    );

    const result = selector(MockStore);

    expect(result).toEqual([MockTournamentA]);
  });
});
