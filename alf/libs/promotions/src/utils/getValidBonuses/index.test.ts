import { DateTime, Settings } from 'luxon';
import { FFunction } from '@namespace/i18n';
import { BONUSES_EXPIRED_TYPES } from '../../constants';
import { BonusDetails, PromotionType } from '../../store/types';
import getValidBonuses from './index';

describe('getValidBonuses', () => {
  let dateHelperMock: FFunction;

  beforeEach(() => {
    const date = DateTime.local(2024, 8, 1);
    Settings.now = () => date.toMillis();

    dateHelperMock = {
      getDateTime: jest.fn()
    } as unknown as FFunction;
  });

  it('should return active CRM bonuses', () => {
    const bonuses: PromotionType[] = [
      {
        bonusTemplateId: '13213',
        isBonusRepeatable: false,
        periodEnd: '2024-09-01',
        periodStart: '2023-09-01',
        type: '',
        enabled: false,
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      }
    ];
    const userParticipatedBonuses: BonusDetails[] = [
      {
        bonusTemplateId: 13213,
        stateDesc: 'active',
        bonusId: 1001,
        bonusSourceType: 'crm',
        bonusName: '',
        bonusTitle: '',
        bonusDescr: '',
        isCashback: false,
        bonusCount: 0,
        bonusEndTime: {
          sec: 0,
          usec: 0
        },
        imageUrl: '',
        promoPage: '',
        state: 0,
        leadId: 0,
        userId: 0,
        fullName: '',
        currency: '',
        inputBetCount: 0,
        inputBetTotal: '',
        inputMaxCount: 0,
        inputMaxTotal: '',
        incomeSum: '',
        outputBetCount: 0,
        outputBetTotal: '',
        outputMaxCount: 0,
        outputMaxTotal: '',
        bonusTime: {
          sec: 0,
          usec: 0
        },
        incomeTime: null,
        outputTime: null,
        maxActivationTime: {
          sec: 0,
          usec: 0
        },
        acceptMode: 0,
        acceptModeDesc: '',
        rejectMode: 0,
        rejectModeDesc: '',
        isWager: false,
        bonusMinSum: '',
        bonusMaxSum: '',
        incomeDepositMin: '',
        incomeDepositMax: '',
        outputBetType: 0
      }
    ];

    (dateHelperMock.getDateTime as jest.Mock).mockImplementation((args) => {
      if (!args) {
        return DateTime.local();
      }

      return DateTime.fromISO(args.date);
    });
    const result = getValidBonuses(
      bonuses,
      userParticipatedBonuses,
      dateHelperMock
    );

    expect(result).toEqual<PromotionType[]>([
      {
        bonusCount: 0,
        bonusTemplateId: '13213',
        isBonusRepeatable: false,
        periodEnd: '2024-09-01',
        bonusId: 1001,
        bonusSourceType: 'crm',
        isBonusFinished: false,
        isBonusActive: true,
        type: '',
        enabled: false,
        periodStart: '2023-09-01',
        originalPeriodStart: '2023-09-01',
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      }
    ]);
  });

  it('should return finished bonus if periodEnd is in the past', () => {
    const bonuses: PromotionType[] = [
      {
        bonusTemplateId: '64537',
        isBonusRepeatable: false,
        periodEnd: '2024-07-01',
        periodStart: '2023-09-01',
        type: '',
        enabled: false,
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      }
    ];
    const userParticipatedBonuses: BonusDetails[] = [
      {
        bonusTemplateId: 64537,
        bonusSourceType: 'crm',
        stateDesc: 'active',
        bonusId: 1002,
        bonusName: '',
        bonusTitle: '',
        bonusDescr: '',
        isCashback: false,
        bonusCount: 0,
        bonusEndTime: {
          sec: 0,
          usec: 0
        },
        imageUrl: '',
        promoPage: '',
        state: 0,
        leadId: 0,
        userId: 0,
        fullName: '',
        currency: '',
        inputBetCount: 0,
        inputBetTotal: '',
        inputMaxCount: 0,
        inputMaxTotal: '',
        incomeSum: '',
        outputBetCount: 0,
        outputBetTotal: '',
        outputMaxCount: 0,
        outputMaxTotal: '',
        bonusTime: {
          sec: 0,
          usec: 0
        },
        incomeTime: null,
        outputTime: null,
        maxActivationTime: {
          sec: 0,
          usec: 0
        },
        acceptMode: 0,
        acceptModeDesc: '',
        rejectMode: 0,
        rejectModeDesc: '',
        isWager: false,
        bonusMinSum: '',
        bonusMaxSum: '',
        incomeDepositMin: '',
        incomeDepositMax: '',
        outputBetType: 0
      }
    ];

    (dateHelperMock.getDateTime as jest.Mock).mockImplementation((args) => {
      if (!args) {
        return DateTime.local();
      }

      return DateTime.fromISO(args.date);
    });
    const result = getValidBonuses(
      bonuses,
      userParticipatedBonuses,
      dateHelperMock
    );

    expect(result).toEqual<PromotionType[]>([
      {
        bonusCount: 0,
        bonusTemplateId: '64537',
        isBonusRepeatable: false,
        periodEnd: '2024-07-01',
        originalPeriodStart: '2023-09-01',
        bonusId: 1002,
        bonusSourceType: 'crm',
        isBonusFinished: true,
        isBonusActive: true,
        type: '',
        enabled: false,
        periodStart: '2023-09-01',
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      }
    ]);
  });

  it('should return null for bonuses with expired CRM state and not repeatable', () => {
    const bonuses: PromotionType[] = [
      {
        bonusTemplateId: '672423',
        isBonusRepeatable: false,
        periodEnd: '2024-09-01',
        periodStart: '2023-09-01',
        type: 'CRM',
        enabled: false,
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      }
    ];
    const userParticipatedBonuses: BonusDetails[] = [
      {
        bonusTemplateId: 672423,
        bonusSourceType: 'crm',
        stateDesc: BONUSES_EXPIRED_TYPES[0], // e.g., 'expired'
        bonusId: 1003,
        bonusName: '',
        bonusTitle: '',
        bonusDescr: '',
        isCashback: false,
        bonusCount: 0,
        bonusEndTime: {
          sec: 0,
          usec: 0
        },
        imageUrl: '',
        promoPage: '',
        state: 0,
        leadId: 0,
        userId: 0,
        fullName: '',
        currency: '',
        inputBetCount: 0,
        inputBetTotal: '',
        inputMaxCount: 0,
        inputMaxTotal: '',
        incomeSum: '',
        outputBetCount: 0,
        outputBetTotal: '',
        outputMaxCount: 0,
        outputMaxTotal: '',
        bonusTime: {
          sec: 0,
          usec: 0
        },
        incomeTime: null,
        outputTime: null,
        maxActivationTime: {
          sec: 0,
          usec: 0
        },
        acceptMode: 0,
        acceptModeDesc: '',
        rejectMode: 0,
        rejectModeDesc: '',
        isWager: false,
        bonusMinSum: '',
        bonusMaxSum: '',
        incomeDepositMin: '',
        incomeDepositMax: '',
        outputBetType: 0
      }
    ];
    (dateHelperMock.getDateTime as jest.Mock).mockImplementation((args) => {
      if (!args) {
        return DateTime.local();
      }

      return DateTime.fromISO(args.date);
    });
    const result = getValidBonuses(
      bonuses,
      userParticipatedBonuses,
      dateHelperMock
    );

    expect(result).toEqual([]);
  });

  it('should show expired bonuses if they are repeatable', () => {
    const bonuses: PromotionType[] = [
      {
        bonusTemplateId: '32141',
        isBonusRepeatable: true,
        periodEnd: '2024-09-01',
        type: '',
        enabled: false,
        periodStart: '2023-09-01',
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      }
    ];
    const userParticipatedBonuses: BonusDetails[] = [
      {
        bonusTemplateId: 32141,
        stateDesc: BONUSES_EXPIRED_TYPES[0], // e.g., 'expired'
        bonusId: 1004,
        bonusSourceType: 'crm',
        bonusName: '',
        bonusTitle: '',
        bonusDescr: '',
        isCashback: false,
        bonusCount: 0,
        bonusEndTime: {
          sec: 0,
          usec: 0
        },
        imageUrl: '',
        promoPage: '',
        state: 0,
        leadId: 0,
        userId: 0,
        fullName: '',
        currency: '',
        inputBetCount: 0,
        inputBetTotal: '',
        inputMaxCount: 0,
        inputMaxTotal: '',
        incomeSum: '',
        outputBetCount: 0,
        outputBetTotal: '',
        outputMaxCount: 0,
        outputMaxTotal: '',
        bonusTime: {
          sec: 0,
          usec: 0
        },
        incomeTime: null,
        outputTime: null,
        maxActivationTime: {
          sec: 0,
          usec: 0
        },
        acceptMode: 0,
        acceptModeDesc: '',
        rejectMode: 0,
        rejectModeDesc: '',
        isWager: false,
        bonusMinSum: '',
        bonusMaxSum: '',
        incomeDepositMin: '',
        incomeDepositMax: '',
        outputBetType: 0
      }
    ];
    (dateHelperMock.getDateTime as jest.Mock).mockImplementation((args) => {
      if (!args) {
        return DateTime.local();
      }

      return DateTime.fromISO(args.date);
    });
    const result = getValidBonuses(
      bonuses,
      userParticipatedBonuses,
      dateHelperMock
    );

    expect(result).toEqual<PromotionType[]>([
      {
        bonusCount: 0,
        bonusTemplateId: '32141',
        isBonusRepeatable: true,
        periodEnd: '2024-09-01',
        originalPeriodStart: '2023-09-01',
        bonusId: 1004,
        bonusSourceType: 'crm',
        isBonusFinished: false,
        isBonusActive: false,
        type: '',
        enabled: false,
        periodStart: '2023-09-01',
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      }
    ]);
  });

  it('should return bonuses sorted by bonusId', () => {
    const bonuses: PromotionType[] = [
      {
        bonusTemplateId: '32131',
        isBonusRepeatable: false,
        periodEnd: '2024-09-01',
        type: '',
        enabled: false,
        periodStart: '',
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      },
      {
        bonusTemplateId: '7854',
        isBonusRepeatable: false,
        periodEnd: '2024-09-01',
        type: '',
        enabled: false,
        periodStart: '',
        startTime: '',
        endTime: '',
        repeatEvery: 0,
        daysOfWeek: [],
        _id: '',
        promoId: '',
        showTakePart: false,
        tags: [],
        showTimerInsteadPeriod: false,
        showLeaderboardAtLobby: false,
        showFrom: '',
        showTo: '',
        titleTranslationKey: '',
        desktop: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        tablet: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        mobile: {
          defaultImageLink: '',
          imagesPerLanguage: [],
          defaultImageLinkDark: ''
        },
        defaultDescriptionTranslationKey: '',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [],
        period: '',
        system: '',
        showDateWhenActive: false,
        frequency: '',
        limitPerPlayer: null,
        nDays: null,
        repetitionsTotal: ''
      }
    ];

    const userParticipatedBonuses: BonusDetails[] = [
      {
        bonusTemplateId: 32131,
        stateDesc: 'active',
        bonusSourceType: 'crm',
        bonusId: 1005,
        bonusName: '',
        bonusTitle: '',
        bonusDescr: '',
        isCashback: false,
        bonusCount: 0,
        bonusEndTime: {
          sec: 0,
          usec: 0
        },
        imageUrl: '',
        promoPage: '',
        state: 0,
        leadId: 0,
        userId: 0,
        fullName: '',
        currency: '',
        inputBetCount: 0,
        inputBetTotal: '',
        inputMaxCount: 0,
        inputMaxTotal: '',
        incomeSum: '',
        outputBetCount: 0,
        outputBetTotal: '',
        outputMaxCount: 0,
        outputMaxTotal: '',
        bonusTime: {
          sec: 0,
          usec: 0
        },
        incomeTime: null,
        outputTime: null,
        maxActivationTime: {
          sec: 0,
          usec: 0
        },
        acceptMode: 0,
        acceptModeDesc: '',
        rejectMode: 0,
        rejectModeDesc: '',
        isWager: false,
        bonusMinSum: '',
        bonusMaxSum: '',
        incomeDepositMin: '',
        incomeDepositMax: '',
        outputBetType: 0
      },
      {
        bonusTemplateId: 7854,
        stateDesc: 'active',
        bonusSourceType: 'crm',
        bonusId: 1006,
        bonusName: '',
        bonusTitle: '',
        bonusDescr: '',
        isCashback: false,
        bonusCount: 0,
        bonusEndTime: {
          sec: 0,
          usec: 0
        },
        imageUrl: '',
        promoPage: '',
        state: 0,
        leadId: 0,
        userId: 0,
        fullName: '',
        currency: '',
        inputBetCount: 0,
        inputBetTotal: '',
        inputMaxCount: 0,
        inputMaxTotal: '',
        incomeSum: '',
        outputBetCount: 0,
        outputBetTotal: '',
        outputMaxCount: 0,
        outputMaxTotal: '',
        bonusTime: {
          sec: 0,
          usec: 0
        },
        incomeTime: null,
        outputTime: null,
        maxActivationTime: {
          sec: 0,
          usec: 0
        },
        acceptMode: 0,
        acceptModeDesc: '',
        rejectMode: 0,
        rejectModeDesc: '',
        isWager: false,
        bonusMinSum: '',
        bonusMaxSum: '',
        incomeDepositMin: '',
        incomeDepositMax: '',
        outputBetType: 0
      }
    ];

    (dateHelperMock.getDateTime as jest.Mock).mockImplementation((args) => {
      if (!args) {
        return DateTime.local();
      }

      return DateTime.fromISO(args.date);
    });

    const result = getValidBonuses(
      bonuses,
      userParticipatedBonuses,
      dateHelperMock
    );

    expect(result[0].bonusId).toBe(1006);
    expect(result[1].bonusId).toBe(1005);
  });
});
