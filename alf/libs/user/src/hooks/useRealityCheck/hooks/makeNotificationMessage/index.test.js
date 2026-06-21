import { useResponsibleGamblingV2 } from '@namespace/cms';
import { useNotificationMessage } from './index';

jest.mock('../../../../utils', () => ({
  roundTime: jest.fn((v) => v),
  toMinutes: jest.fn(() => 0),
  getTimeDuration: jest.fn(() => ({ hours: 1, minutes: 30 }))
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn(() => ({ pathname: '' })),
  useHistory: jest.fn(() => ({ push: jest.fn() })),
  useI18n: jest.fn().mockReturnValue({
    f: {
      getDateTime: jest.fn(() => ({
        diffNow: jest.fn()
      }))
    }
  })
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn(() => (value) => value)
}));

jest.mock('@namespace/cms', () => ({
  useResponsibleGamblingV2: jest.fn()
}));

describe('@bets/useRealityCheck/makeNotification', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useResponsibleGamblingV2.mockReturnValue({
      isResponsibleGamblingV2: false
    });
  });

  it('should not create "title" when "hideRealityCheckNotificationPeriod" is true', () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useNotificationMessage({
          hideRealityCheckNotificationPeriod: true,
          isShowReport: false
        })
    });

    const data = {
      from_ts: Date.now(),
      total: '',
      win: '',
      bets: '',
      currency: '',
      period: ''
    };

    const result = hookResult.current.create(data);

    // no title
    expect(result).toEqual(
      expect.not.objectContaining({
        title: expect.anything()
      })
    );
  });

  it('should create "title" when "hideRealityCheckNotificationPeriod" is false', () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useNotificationMessage({
          hideRealityCheckNotificationPeriod: false,
          isShowReport: true
        })
    });

    const data = {
      from_ts: Date.now(),
      total: '',
      win: '',
      bets: '',
      currency: '',
      period: ''
    };

    const result = hookResult.current.create(data);

    expect(result).toEqual({
      body: ['responsibleGambling.realityCheckReport', [1, 30, '', '', '', '']],
      title: ['responsibleGambling.realityCheck.Report.sessionDuration', [[0]]]
    });
  });

  it('should use V2 message and never create "title" when responsibleGamblingV2 is enabled', () => {
    useResponsibleGamblingV2.mockReturnValue({
      isResponsibleGamblingV2: true
    });

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () =>
        useNotificationMessage({
          hideRealityCheckNotificationPeriod: false,
          isShowReport: true
        })
    });

    const data = {
      from_ts: Date.now(),
      total: 't',
      win: 'w',
      bets: 'b',
      currency: 'USD',
      period: 'day'
    };

    const result = hookResult.current.create(data);

    // V2 body shape
    expect(result).toEqual({
      body: ['web.responsiblegambling.v2.realitycheck.limit.reached', [1]]
    });

    expect(result).toEqual(
      expect.not.objectContaining({
        title: expect.anything()
      })
    );
  });
});
