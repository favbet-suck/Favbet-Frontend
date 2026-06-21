import { MockStore } from '../../../../mocks';
import { MockEventA } from '../../../../mocks/event';
import { selectEventField } from './index';

describe('selectEventField', () => {
  it('should return undefined if event not exists', () => {
    const selector = selectEventField(10, ['eventName']);

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });

  it('should return undefined if the field not exists in event', () => {
    const selector = selectEventField(MockEventA.eventId, ['field']);

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });

  it('should return field value by path', () => {
    const selector = selectEventField(MockEventA.eventId, ['eventName']);

    const result = selector(MockStore);

    expect(result).toEqual(MockEventA.eventName);
  });

  it('should return field value by string path', () => {
    const selector = selectEventField(MockEventA.eventId, 'eventName');

    const result = selector(MockStore);

    expect(result).toEqual(MockEventA.eventName);
  });
});
