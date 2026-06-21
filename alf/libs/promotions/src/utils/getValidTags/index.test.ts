import { renderHook } from '@testing-library/react';
import { useSettingsStore } from '@namespace/cms';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { FilteredSegments } from '../../store/types';
import getValidTags from './index';

const enabledTags = {
  all: {
    categoryNameTranslationKey: 'content.promo.category.all',
    categoryName: 'all',
    list: {
      new_welcome: {
        itemId: 'new_welcome',
        userSegments: []
      },
      vip_tour: {
        itemId: 'vip_tour',
        userSegments: ['only_vip']
      },
      predictor: {
        itemId: 'predictor',
        userSegments: []
      },
      fruits_of_fire: {
        itemId: 'fruits_of_fire',
        userSegments: []
      },
      epl: {
        itemId: 'epl',
        userSegments: []
      },
      battle_of_the_oracles: {
        itemId: 'battle_of_the_oracles',
        userSegments: []
      },
      autumn_fiesta: {
        itemId: 'autumn_fiesta',
        userSegments: []
      },
      highodds: {
        itemId: 'highodds',
        userSegments: []
      },
      formula1: {
        itemId: 'formula1',
        userSegments: []
      },
      hot_spins: {
        itemId: 'hot_spins',
        userSegments: []
      },
      cashout: {
        itemId: 'cashout',
        userSegments: []
      },
      top_express: {
        itemId: 'top_express',
        userSegments: []
      },
      vip_bet: {
        itemId: 'vip_bet',
        userSegments: []
      },
      adventure_monday: {
        itemId: 'adventure_monday',
        userSegments: []
      },
      favbet_jackpot: {
        itemId: 'favbet_jackpot',
        userSegments: []
      },
      fly_and_play_win_today: {
        itemId: 'fly_and_play_win_today',
        userSegments: []
      },
      drops_wheels: {
        itemId: 'drops_wheels',
        userSegments: []
      },
      blackjack_league: {
        itemId: 'blackjack_league',
        userSegments: []
      },
      yeet_sweet: {
        itemId: 'yeet_sweet',
        userSegments: []
      },
      crash_wins: {
        itemId: 'crash_wins',
        userSegments: []
      },
      mega_wheel_madness: {
        itemId: 'mega_wheel_madness',
        userSegments: []
      },
      spinoleague: {
        itemId: 'spinoleague',
        userSegments: []
      },
      spin_and_win: {
        itemId: 'spin_and_win',
        userSegments: []
      },
      reel_of_fortune: {
        itemId: 'reel_of_fortune',
        userSegments: []
      },
      drops_wins: {
        itemId: 'drops_wins',
        userSegments: []
      },
      'express-of-day': {
        itemId: 'express-of-day',
        userSegments: []
      }
    },
    userSegments: []
  },
  new: {
    categoryNameTranslationKey: 'content.promo.category.new',
    categoryName: 'new',
    list: {
      predictor: {
        itemId: 'predictor',
        userSegments: []
      },
      battle_of_the_oracles: {
        itemId: 'battle_of_the_oracles',
        userSegments: []
      },
      fruits_of_fire: {
        itemId: 'fruits_of_fire',
        userSegments: []
      },
      autumn_fiesta: {
        itemId: 'autumn_fiesta',
        userSegments: []
      },
      hot_spins: {
        itemId: 'hot_spins',
        userSegments: []
      },
      epl: {
        itemId: 'epl',
        userSegments: []
      },
      adventure_monday: {
        itemId: 'adventure_monday',
        userSegments: []
      },
      fly_and_play_win_today: {
        itemId: 'fly_and_play_win_today',
        userSegments: []
      },
      highodds: {
        itemId: 'highodds',
        userSegments: []
      },
      formula1: {
        itemId: 'formula1',
        userSegments: []
      },
      cashout: {
        itemId: 'cashout',
        userSegments: []
      },
      vip_bet: {
        itemId: 'vip_bet',
        userSegments: []
      }
    },
    userSegments: []
  },
  sport: {
    categoryNameTranslationKey: 'content.promo.category.sport',
    categoryName: 'sport',
    list: {
      new_welcome: {
        itemId: 'new_welcome',
        userSegments: []
      },
      predictor: {
        itemId: 'predictor',
        userSegments: []
      },
      epl: {
        itemId: 'epl',
        userSegments: []
      },
      battle_of_the_oracles: {
        itemId: 'battle_of_the_oracles',
        userSegments: []
      },
      formula1: {
        itemId: 'formula1',
        userSegments: []
      },
      vip_bet: {
        itemId: 'vip_bet',
        userSegments: []
      },
      cashout: {
        itemId: 'cashout',
        userSegments: []
      },
      highodds: {
        itemId: 'highodds',
        userSegments: []
      },
      'express-of-day': {
        itemId: 'express-of-day',
        userSegments: []
      },
      top_express: {
        itemId: 'top_express',
        userSegments: []
      }
    },
    userSegments: []
  }
};
const parsedConfig = {
  promotions: {
    enabled: true,
    placeholderImage:
      '/minio/list-promotions/template-promotion/img/nopromos.png',
    categories: {
      all: {
        categoryNameTranslationKey: 'content.promo.category.all',
        categoryName: 'all',
        list: {
          new_welcome: {
            itemId: 'new_welcome',
            userSegments: []
          },
          vip_tour: {
            itemId: 'vip_tour',
            userSegments: ['only_vip']
          },
          predictor: {
            itemId: 'predictor',
            userSegments: []
          },
          fruits_of_fire: {
            itemId: 'fruits_of_fire',
            userSegments: []
          },
          epl: {
            itemId: 'epl',
            userSegments: []
          },
          battle_of_the_oracles: {
            itemId: 'battle_of_the_oracles',
            userSegments: []
          },
          autumn_fiesta: {
            itemId: 'autumn_fiesta',
            userSegments: []
          },
          highodds: {
            itemId: 'highodds',
            userSegments: []
          },
          formula1: {
            itemId: 'formula1',
            userSegments: []
          },
          hot_spins: {
            itemId: 'hot_spins',
            userSegments: []
          },
          cashout: {
            itemId: 'cashout',
            userSegments: []
          },
          top_express: {
            itemId: 'top_express',
            userSegments: []
          },
          vip_bet: {
            itemId: 'vip_bet',
            userSegments: []
          },
          adventure_monday: {
            itemId: 'adventure_monday',
            userSegments: []
          },
          favbet_jackpot: {
            itemId: 'favbet_jackpot',
            userSegments: []
          },
          fly_and_play_win_today: {
            itemId: 'fly_and_play_win_today',
            userSegments: []
          },
          drops_wheels: {
            itemId: 'drops_wheels',
            userSegments: []
          },
          blackjack_league: {
            itemId: 'blackjack_league',
            userSegments: []
          },
          yeet_sweet: {
            itemId: 'yeet_sweet',
            userSegments: []
          },
          crash_wins: {
            itemId: 'crash_wins',
            userSegments: []
          },
          mega_wheel_madness: {
            itemId: 'mega_wheel_madness',
            userSegments: []
          },
          spinoleague: {
            itemId: 'spinoleague',
            userSegments: []
          },
          spin_and_win: {
            itemId: 'spin_and_win',
            userSegments: []
          },
          reel_of_fortune: {
            itemId: 'reel_of_fortune',
            userSegments: []
          },
          drops_wins: {
            itemId: 'drops_wins',
            userSegments: []
          },
          'express-of-day': {
            itemId: 'express-of-day',
            userSegments: []
          }
        },
        userSegments: []
      },
      new: {
        categoryNameTranslationKey: 'content.promo.category.new',
        categoryName: 'new',
        list: {
          predictor: {
            itemId: 'predictor',
            userSegments: []
          },
          battle_of_the_oracles: {
            itemId: 'battle_of_the_oracles',
            userSegments: []
          },
          fruits_of_fire: {
            itemId: 'fruits_of_fire',
            userSegments: []
          },
          autumn_fiesta: {
            itemId: 'autumn_fiesta',
            userSegments: []
          },
          hot_spins: {
            itemId: 'hot_spins',
            userSegments: []
          },
          epl: {
            itemId: 'epl',
            userSegments: []
          },
          adventure_monday: {
            itemId: 'adventure_monday',
            userSegments: []
          },
          fly_and_play_win_today: {
            itemId: 'fly_and_play_win_today',
            userSegments: []
          },
          highodds: {
            itemId: 'highodds',
            userSegments: []
          },
          formula1: {
            itemId: 'formula1',
            userSegments: []
          },
          cashout: {
            itemId: 'cashout',
            userSegments: []
          },
          vip_bet: {
            itemId: 'vip_bet',
            userSegments: []
          }
        },
        userSegments: []
      },
      sport: {
        categoryNameTranslationKey: 'content.promo.category.sport',
        categoryName: 'sport',
        list: {
          new_welcome: {
            itemId: 'new_welcome',
            userSegments: []
          },
          predictor: {
            itemId: 'predictor',
            userSegments: []
          },
          epl: {
            itemId: 'epl',
            userSegments: []
          },
          battle_of_the_oracles: {
            itemId: 'battle_of_the_oracles',
            userSegments: []
          },
          formula1: {
            itemId: 'formula1',
            userSegments: []
          },
          vip_bet: {
            itemId: 'vip_bet',
            userSegments: []
          },
          cashout: {
            itemId: 'cashout',
            userSegments: []
          },
          highodds: {
            itemId: 'highodds',
            userSegments: []
          },
          'express-of-day': {
            itemId: 'express-of-day',
            userSegments: []
          },
          top_express: {
            itemId: 'top_express',
            userSegments: []
          }
        },
        userSegments: []
      },
      casino: {
        categoryNameTranslationKey: 'content.promo.category.casino',
        categoryName: 'casino',
        list: {
          new_welcome: {
            itemId: 'new_welcome',
            userSegments: []
          },
          fruits_of_fire: {
            itemId: 'fruits_of_fire',
            userSegments: []
          },
          autumn_fiesta: {
            itemId: 'autumn_fiesta',
            userSegments: []
          },
          hot_spins: {
            itemId: 'hot_spins',
            userSegments: []
          },
          fly_and_play_win_today: {
            itemId: 'fly_and_play_win_today',
            userSegments: []
          },
          favbet_jackpot: {
            itemId: 'favbet_jackpot',
            userSegments: []
          },
          adventure_monday: {
            itemId: 'adventure_monday',
            userSegments: []
          },
          drops_wheels: {
            itemId: 'drops_wheels',
            userSegments: []
          },
          blackjack_league: {
            itemId: 'blackjack_league',
            userSegments: []
          },
          yeet_sweet: {
            itemId: 'yeet_sweet',
            userSegments: []
          },
          crash_wins: {
            itemId: 'crash_wins',
            userSegments: []
          },
          mega_wheel_madness: {
            itemId: 'mega_wheel_madness',
            userSegments: []
          },
          spinoleague: {
            itemId: 'spinoleague',
            userSegments: []
          },
          spin_and_win: {
            itemId: 'spin_and_win',
            userSegments: []
          },
          reel_of_fortune: {
            itemId: 'reel_of_fortune',
            userSegments: []
          },
          drops_wins: {
            itemId: 'drops_wins',
            userSegments: []
          }
        },
        userSegments: []
      },
      info: {
        categoryNameTranslationKey: 'content.promo.category.info',
        categoryName: 'info',
        list: {
          vip_bet: {
            itemId: 'vip_bet',
            userSegments: []
          },
          cashout: {
            itemId: 'cashout',
            userSegments: []
          },
          'express-of-day': {
            itemId: 'express-of-day',
            userSegments: []
          },
          highodds: {
            itemId: 'highodds',
            userSegments: []
          }
        },
        userSegments: []
      },
      hot: {
        categoryNameTranslationKey: 'content.promo.category.hot',
        categoryName: 'hot',
        list: {},
        userSegments: []
      },
      social: {
        categoryNameTranslationKey: 'content.promo.category.social',
        categoryName: 'social',
        list: {
          promotions_social_networks: {
            itemId: 'promotions_social_networks',
            userSegments: []
          }
        },
        userSegments: []
      }
    }
  }
};
const promotionsApi = [
  {
    _id: '63a3303a7619b9001cee35a2',
    type: 'promotion',
    enabled: true,
    showTakePart: false,
    tags: ['casino'],
    showTimerInsteadPeriod: false,
    promotionPageItems: [
      {
        item: 'htmlSnippet',
        snippetId: 'promo.mobile_app'
      }
    ],
    mayBeInterestedIn: [],
    promoId: 'mobile_app',
    defaultDescriptionSnippetId: 'promo.mobile_app',
    titleTranslationKey: 'content.promo.mobile_app',
    periodStart: '2022-12-01T19:56:00.000Z',
    periodEnd: '2022-12-31T21:59:00.000Z',
    showFrom: '2022-12-01T19:56:00.000Z',
    showTo: '2022-12-31T21:59:00.000Z',
    actionLink: '/mobile/',
    leaderboardPrizes: [],
    showLeaderboardAtLobby: false,
    defaultDescriptionTranslationKey: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: 0,
    nDays: 0,
    repetitionsTotal: '',
    startTime: '14:00',
    endTime: '16:00',
    desktop: {
      defaultImageLink:
        '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink:
        '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink:
        '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    settingsPerCurrency: [
      {
        _id: '639cb14571a895001bc58966',
        currency: 'BRL',
        descriptionSnippetId: 'promo.mobile_app',
        desktop: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc58967',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        },
        tablet: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc58967',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        }
      },
      {
        _id: '639cb14571a895001bc5896c',
        currency: 'EUR',
        descriptionSnippetId: 'promo.mobile_app',
        desktop: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc5896d',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        },
        tablet: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc5896d',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        },
        mobile: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc5896d',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        }
      },
      {
        _id: '639cb14571a895001bc58972',
        currency: 'UAH',
        descriptionSnippetId: 'promo.mobile_app',
        desktop: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc58973',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        },
        tablet: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc58973',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        },
        mobile: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc58973',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        }
      },
      {
        _id: '639cb14571a895001bc58978',
        currency: 'USD',
        descriptionSnippetId: 'promo.mobile_app',
        desktop: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc58979',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            },
            {
              _id: '639cb14571a895001bc5897a',
              language: 'es',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_es.jpg'
            }
          ],
          imageLinkDark: ''
        },
        tablet: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc58979',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            },
            {
              _id: '639cb14571a895001bc5897a',
              language: 'es',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_es.jpg'
            }
          ],
          imageLinkDark: ''
        },
        mobile: {
          imageLink: '',
          imagesPerLanguage: [
            {
              _id: '639cb14571a895001bc58979',
              language: 'en',
              imageLink:
                '/minio/list-promotions/mobile-app/img/main/1920x757_app_eng.jpg'
            }
          ],
          imageLinkDark: ''
        }
      }
    ]
  }
];
const activePromoType = 'promotions';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useMemo: jest.fn((f) => f()),
  useCallback: jest.fn((val) => val),
  useContext: jest.fn().mockReturnValue([
    {
      role: 'guest',
      activeWallet: {},
      isDefaultRegisteredUser: true,
      vipStatus: [],
      settings: {
        bTag: {}
      }
    }
  ])
}));

jest.mock('luxon', () => ({
  DateTime: {
    local: jest.fn(() => ({
      diff: jest.fn(() => ({
        milliseconds: 1000
      }))
    }))
  }
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({
    pathname: '/promotions'
  }),
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    f: {
      getDateTime: jest.fn(() => ({
        minus: jest.fn(() => ({ toISODate: jest.fn() })),
        plus: jest.fn(() => ({ toISODate: jest.fn() }))
      }))
    }
  })
}));

describe('getValidTags', () => {
  beforeEach(() => {
    useSettingsStore.setState({
      otherSettings: {
        groups: {}
      }
    });
  });

  it('should return valid tags when user belongs to correct segments', () => {
    const { result } = renderHook<FilteredSegments, void>(
      useUserSegmentsIncludes
    );
    const validTags = getValidTags(
      enabledTags,
      parsedConfig,
      promotionsApi,
      activePromoType,
      result.current
    );

    expect(validTags).toEqual([]);
  });
});
