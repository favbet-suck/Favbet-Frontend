import { MockStore } from '../../../../mocks';
import { MockEventA } from '../../../../mocks/event';
import { selectEventFields } from './index';

describe('selectEventFields', () => {
  it('should return undefined if event not exists', () => {
    const selector = selectEventFields(
      10,
      ['eventResultTotalJson'] as const,
      ['showCornerCards', 'showFieldUrine'] as const
    );

    const result = selector(MockStore);

    expect(result).toEqual({});
  });

  it('should return undefined by wrong path', () => {
    const selector = selectEventFields(
      MockEventA.eventId,
      ['eventResultTotalJson', 'notExistingField'] as const,
      ['showCornerCards', 'showFieldUrine'] as const
    );

    const result = selector(MockStore);

    expect(result).toEqual({});
  });

  it('should return event fields by keys', () => {
    const selector = selectEventFields(
      MockEventA.eventId,
      ['eventResultTotalJson'] as const,
      ['showCornerCards', 'showFieldUrine'] as const
    );

    const result = selector(MockStore);

    expect(result).toEqual({
      showCornerCards: MockEventA.eventResultTotalJson.showCornerCards,
      showFieldUrine: MockEventA.eventResultTotalJson.showFieldUrine
    });
  });
});
