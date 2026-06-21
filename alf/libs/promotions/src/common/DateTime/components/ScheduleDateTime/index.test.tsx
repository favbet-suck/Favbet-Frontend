import { render } from '@testing-library/react';
import { DateTime, Settings } from 'luxon';
import { formatters as mockFormatters } from '../../mocks';
import ScheduleDateTime from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest
    .fn()
    .mockReturnValue([{}, { SET_LANG_TRANSLATIONS: jest.fn() }])
}));

jest.mock('@namespace/i18n', () => {
  const f = mockFormatters('utc');

  return {
    useI18n: jest.fn().mockReturnValue({
      t: jest.fn((value: string) => {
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

describe('promotions/src/common/DateTime/components/ScheduleDateTime', () => {
  beforeEach(() => {
    const date = DateTime.local(2023, 11, 5, 14, 0, 0); // 05.11.23 14:00 Sunday
    Settings.now = () => date.toMillis();
  });

  it('Timer should be rendered in ScheduleDateTime component if showTimerInsteadPeriod is true', () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{ ...promoMock }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer"]')
    ).toBeInTheDocument();
  });

  it(`Timer should be rendered in ScheduleDateTime component if 
      showTimerInsteadPeriod is false and showDateWhenActive is false`, () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{ ...promoMock, showDateWhenActive: false }}
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer"]')
    ).toBeInTheDocument();
  });

  it('should be one active date (05.11.2023) displayed if showDateWhenActive is true (in mock)', () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{ ...promoMock }}
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-date"]')?.textContent
    ).toEqual('05.11.2023');
  });

  it('should be in finished state if current date after endDate', () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{ ...promoMock, periodEnd: '2023-11-04T00:00:00.000Z' }}
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-testid="schedule-date-time"]')?.textContent
    ).toEqual('Finished');
  });

  it('should be displayed active period from 03.11.2023 to 06.11.2023', () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{ ...promoMock, period: 'week' }}
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-date"]')?.textContent
    ).toEqual('03.11.2023 - 06.11.2023');
  });

  it('should be displayed only one active day 05.11.23', () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{ ...promoMock, period: 'week', daysOfWeek: ['sunday'] }}
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-date"]')?.textContent
    ).toEqual('05.11.2023');
  });

  it(`should be displayed only one active day 05.11.23 if there is possibleBonusActivationTime
   field and this time is not later than periodStart`, () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{
          ...promoMock,
          possibleBonusActivationTime: DateTime.local(2023, 11, 4, 14, 0, 0)
        }}
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-date"]')?.textContent
    ).toEqual('05.11.2023');
  });

  it(`should be displayed active period from 04.11.2023(not 03.11.2023) to 06.11.2023 
  if there is possibleBonusActivationTime and this time is later than periodStart`, () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{
          ...promoMock,
          period: 'week',
          possibleBonusActivationTime: DateTime.local(2023, 11, 4, 0, 0, 0) // this date should be first in period
        }}
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-date"]')?.textContent
    ).toEqual('04.11.2023 - 06.11.2023');
  });

  it(`should be displayed "Available again in" title in time if frequency is "oncePerNDays" and bonusCount is more than 0`, () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{
          ...promoMock,
          possibleBonusActivationTime: DateTime.local(2023, 11, 6, 14, 0, 0),
          frequency: 'oncePerNDays',
          bonusCount: 1
        }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toEqual('Available again in');
  });

  it(`should be displayed "Will begin in" title in time if frequency is not "oncePerNDays" or bonusCount is equal 0`, () => {
    const { container } = render(
      <ScheduleDateTime
        promoData={{
          ...promoMock,
          possibleBonusActivationTime: DateTime.local(2023, 11, 6, 14, 0, 0),
          bonusCount: 0
        }}
        showTimerInsteadPeriod={true}
        isRecentlyPromo={false}
        activePromoType="promotions"
        isPromoDetailsPage={false}
      />
    );

    expect(
      container.querySelector('[data-role="promotions-timer-text"]')
        ?.textContent
    ).toEqual('Will begin in');
  });
});
