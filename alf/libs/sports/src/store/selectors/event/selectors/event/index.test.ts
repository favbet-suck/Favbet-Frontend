import { MockStore } from '../../../../mocks';
import { MockEventA } from '../../../../mocks/event';
import { selectEventById } from './index';

describe('selectEventById', () => {
  it('should return undefined if event not found', () => {
    const selector = selectEventById(10);

    const result = selector(MockStore);

    expect(result).toEqual(undefined);
  });

  it('should return correct event data by id', () => {
    const selector = selectEventById(MockEventA.eventId);

    const result = selector(MockStore);

    expect(result).toEqual(MockEventA);
  });
});
