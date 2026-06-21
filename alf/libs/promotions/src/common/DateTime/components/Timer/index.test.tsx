import { render } from '@testing-library/react';
import Timer from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return {
        'web.promo.timer.begin': 'Will begin in',
        'web.promo.timer.end': 'Will end in',
        'web.promo.timer.availableagain': 'Available again in'
      }[value];
    }),
    f: {
      getDateTime: jest.fn(() => ({
        toMillis: jest.fn()
      }))
    }
  })
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest
    .fn()
    .mockReturnValue([{}, { SET_TIMER_IS_COMPLETED: jest.fn() }])
}));

describe('promotions/src/common/DateTime/components/Timer', () => {
  it('Timer component is on active state', () => {
    const { container } = render(
      <Timer
        timerType="end"
        periodStart={1}
        periodEnd={1}
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toContain('Will end in');
  });

  it('Timer component is on waiting state', () => {
    const { container } = render(
      <Timer
        timerType="begin"
        periodStart={1}
        periodEnd={1}
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toContain('Will begin in');
  });

  it('Timer component has "Available again in" title if timerType is availableagain', () => {
    const { container } = render(
      <Timer
        timerType="availableagain"
        periodStart={1}
        periodEnd={1}
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toContain('Available again in');
  });
});
