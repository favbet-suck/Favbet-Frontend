import { render } from '@testing-library/react';
import { DateTime, Settings } from 'luxon';
import { formatters as mockFormatters } from '../../mocks';
import CommonDateTime from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest
    .fn()
    .mockReturnValue([{}, { SET_TIMER_IS_COMPLETED: jest.fn() }])
}));

jest.mock('@namespace/i18n', () => {
  const f = mockFormatters('utc');

  return {
    useI18n: jest.fn().mockReturnValue({
      t: jest.fn((value) => {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        return {
          'web.promotions.dates': 'Promo date',
          'web.tournaments.dates': 'Tournament dates',
          'web.promo.timer.days': 'days',
          'web.promo.timer.hours': 'hours',
          'web.promo.timer.minutes': 'minutes',
          'web.promo.timer.seconds': 'seconds',
          'web.promo.timer.finished': 'Finished',
          'web.promo.timer.begin': 'Will begin in',
          'web.promo.timer.end': 'Will end in',
          'web.promo.timer.availableagain': 'Available again in'
        }[value];
      }),
      f
    })
  };
});

const promoMock = {
  _id: '3214124125125512',
  enabled: true,
  bonusTemplateId: '1658',
  showTakePart: false,
  tags: ['casino', 'sports', 'hot'],
  showLeaderboardAtLobby: false,
  titleTranslationKey: 'content.test.1',
  desktop: {
    defaultImageLink: '/minio/YK-promos/DEFAULT.png',
    defaultImageLinkDark: '/minio/YK-promos/DEFAULT.png',
    imagesPerLanguage: []
  },
  tablet: {
    defaultImageLink: '/minio/YK-promos/DEFAULT.png',
    defaultImageLinkDark: '/minio/YK-promos/DEFAULT.png',
    imagesPerLanguage: []
  },
  mobile: {
    defaultImageLink: '/minio/YK-promos/DEFAULT.png',
    defaultImageLinkDark: '/minio/YK-promos/DEFAULT.png',
    imagesPerLanguage: []
  },
  defaultDescriptionTranslationKey: 'content.bonus.test88.description',
  defaultDescriptionSnippetId: 'bonus-test',
  settingsPerCurrency: [],
  promotionPageItems: [],
  mayBeInterestedIn: [],
  leaderboardPrizes: [],
  userSegments: [],
  isBonusRepeatable: true,
  system: 'BS',
  frequency: 'oncePerNDays',
  repetitionsTotal: 'noRestrictions',
  limitPerPlayer: 8,
  nDays: 2,
  isBonusFinished: true,
  promoId: 'test-sanya1',
  type: 'promotion',
  showTimerInsteadPeriod: false,
  showFrom: '2023-10-16T00:46:00.000Z',
  showTo: '2023-12-07T11:46:00.000Z',
  setSchedule: true,
  periodStart: '2023-10-18T00:00:00.000Z',
  periodEnd: '2023-11-30T00:00:00.000Z',
  startTime: '10:00',
  endTime: '21:00',
  repeatEvery: 1,
  period: 'day',
  daysOfWeek: ['friday', 'saturday', 'sunday', 'monday'],
  showDateWhenActive: true
};

describe('promotions/src/common/DateTime/components/CommonDateTime', () => {
  beforeEach(() => {
    const date = DateTime.local(2023, 11, 5, 14, 0, 0); // 05.10.23
    Settings.now = () => date.toMillis();
  });

  it('Timer should be rendered in ScheduleDateTime component if showTimerInsteadPeriod is true', () => {
    const { container } = render(
      <CommonDateTime
        promoData={{ ...promoMock }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer"]')
    ).toBeInTheDocument();
  });

  it('should be in active state', () => {
    const { container } = render(
      <CommonDateTime
        promoData={{ ...promoMock }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toEqual('Will end in');
  });

  it('should be in waiting state', () => {
    const { container } = render(
      <CommonDateTime
        promoData={{ ...promoMock, periodStart: '2023-11-06T00:00:00.000Z' }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toEqual('Will begin in');
  });

  it('should be in finished state', () => {
    const { container } = render(
      <CommonDateTime
        promoData={{ ...promoMock, periodEnd: '2023-11-04T00:00:00.000Z' }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
      />
    );

    expect(
      container.querySelector('[data-testid="common-date-time"]')?.textContent
    ).toEqual('Finished');
  });

  it('date period should be displayed if showTimerInsteadPeriod is false', () => {
    const { container } = render(
      <CommonDateTime
        promoData={{ ...promoMock }}
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
      />
    );

    expect(
      container.querySelector('[data-role="promotions-date"]')?.textContent
    ).toEqual('18.10.2023 - 30.11.2023');
  });

  it('should be in waiting state and has "Available again in" title if frequency is "oncePerNDays" and bonusCount > 0', () => {
    const { container } = render(
      <CommonDateTime
        promoData={{
          ...promoMock,
          periodStart: '2023-11-06T00:00:00.000Z',
          frequency: 'oncePerNDays',
          bonusCount: 1
        }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toEqual('Available again in');
  });

  it('should be in waiting state and has "Will begin in" title if frequency is not "oncePerNDays" or bonusCount != 0', () => {
    const { container } = render(
      <CommonDateTime
        promoData={{
          ...promoMock,
          periodStart: '2023-11-06T00:00:00.000Z',
          bonusCount: 0
        }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toEqual('Will begin in');
  });
});
