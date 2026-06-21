import { render, screen } from '@testing-library/react';
import DateTime from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}])
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value),
    f: {
      getDateTime: jest.fn(() => ({
        toFormat: jest.fn(),
        diff: jest.fn(() => ({
          toObject: jest.fn().mockReturnValue({ hours: 1 })
        })),
        startOf: jest.fn(() => ({
          toFormat: jest.fn(),
          plus: jest.fn(() => ({
            toISODate: jest.fn(),
            toFormat: jest.fn(),
            plus: jest.fn()
          }))
        })),
        endOf: jest.fn(() => ({
          toFormat: jest.fn(),
          plus: jest.fn(() => ({
            toISODate: jest.fn(),
            toFormat: jest.fn()
          }))
        })),
        plus: jest.fn(() => ({
          toISODate: jest.fn(),
          toFormat: jest.fn(),
          plus: jest.fn()
        }))
      })),
      getFormats: jest.fn().mockReturnValue({})
    }
  }),
  DATE_FORMATS_TYPES: {}
}));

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

describe('promotions/src/common/DateTime', () => {
  it('CommonDateTime should be rendered when setSchedule is false', () => {
    render(
      <DateTime
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
        promoData={{ ...promoMock, setSchedule: false }}
      />
    );

    const scheduleDateTime = screen.queryByTestId('schedule-date-time');
    const commonDateTime = screen.queryByTestId('common-date-time');

    expect(scheduleDateTime).toBeNull();
    expect(commonDateTime).toBeInTheDocument();
  });

  it('ScheduleDateTime should be rendered when setSchedule is true', () => {
    render(
      <DateTime
        showTimerInsteadPeriod={false}
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
        activePromoType="promotions"
        promoData={{ ...promoMock, setSchedule: true }}
      />
    );
    const commonDateTime = screen.queryByTestId('common-date-time');
    const scheduleDateTime = screen.queryByTestId('schedule-date-time');

    expect(scheduleDateTime).toBeInTheDocument();
    expect(commonDateTime).toBeNull();
  });
});
