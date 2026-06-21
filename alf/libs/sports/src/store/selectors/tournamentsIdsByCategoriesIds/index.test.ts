import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockCategoryA } from '../../mocks/category';
import { MockTournamentIds } from '../../mocks/tournaments';
import type { ServiceId } from '../../types';
import { selectTournamentsIdsByCategoriesIds } from './index';

describe('selectTournamentsIdsByCategoriesIds', () => {
  it('should return empty array if no categories', () => {
    const selector = selectTournamentsIdsByCategoriesIds([10], MODE.PRE_MATCH);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return empty array if no tournaments by service id', () => {
    const selector = selectTournamentsIdsByCategoriesIds(
      [MockCategoryA.categoryId],
      2 as ServiceId
    );

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return tournaments ids by categories ids', () => {
    const selector = selectTournamentsIdsByCategoriesIds(
      [MockCategoryA.categoryId],
      MODE.PRE_MATCH
    );

    const result = selector(MockStore);

    expect(result).toEqual(MockTournamentIds);
  });
});
