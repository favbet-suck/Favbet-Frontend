import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockSportA } from '../../mocks/sport';
import type { ServiceId } from '../../types';
import { selectSportById } from './index';

describe('selectSportById', () => {
  it('should return undefined if no sport', () => {
    const selector = selectSportById(10, MODE.PRE_MATCH);

    const result = selector(MockStore);

    expect(result).toEqual(undefined);
  });

  it('should return undefined if no sport by service id', () => {
    const selector = selectSportById(MockSportA.sportId, 2 as ServiceId);

    const result = selector(MockStore);

    expect(result).toEqual(undefined);
  });

  it('should return sport by id', () => {
    const selector = selectSportById(MockSportA.sportId, MODE.PRE_MATCH);

    const result = selector(MockStore);

    expect(result).toEqual(MockSportA);
  });
});
