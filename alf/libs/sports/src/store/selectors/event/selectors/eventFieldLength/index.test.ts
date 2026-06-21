import { MockStore } from '../../../../mocks';
import { MockEventA } from '../../../../mocks/event';
import { selectEventFieldLength } from './index';

describe('selectEventFieldLength', () => {
  it('should return undefined if event not exists', () => {
    const selector = selectEventFieldLength(10, ['eventName']);

    const result = selector(MockStore);

    expect(result).toBe(0);
  });

  it('should return undefined if the field not exists in event', () => {
    const selector = selectEventFieldLength(MockEventA.eventId, ['field']);

    const result = selector(MockStore);

    expect(result).toBe(0);
  });

  it('should return field length value by path', () => {
    const selector = selectEventFieldLength(MockEventA.eventId, ['eventName']);

    const result = selector(MockStore);

    expect(result).toEqual(MockEventA.eventName.length);
  });

  it('should return field length value by string path', () => {
    const selector = selectEventFieldLength(MockEventA.eventId, 'eventName');

    const result = selector(MockStore);

    expect(result).toEqual(MockEventA.eventName.length);
  });
});
