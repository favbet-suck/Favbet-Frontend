import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockSportA } from '../../mocks/sport';
import type { ServiceId } from '../../types';
import { selectSportBySportSlug } from './index';

describe('selectSportBySportSlug', () => {
  it('should return undefined if no sport by shortSlug', () => {
    const selector = selectSportBySportSlug('test', MODE.PRE_MATCH);

    const result = selector(MockStore);

    expect(result).toEqual(undefined);
  });

  it('should return undefined if no sport by service id', () => {
    const selector = selectSportBySportSlug(
      MockSportA.sportSlug,
      2 as ServiceId
    );

    const result = selector(MockStore);

    expect(result).toEqual(undefined);
  });

  it('should return sport by shortSlug', () => {
    const selector = selectSportBySportSlug(
      MockSportA.sportSlug,
      MODE.PRE_MATCH
    );

    const result = selector(MockStore);

    expect(result).toEqual(MockSportA);
  });
});
