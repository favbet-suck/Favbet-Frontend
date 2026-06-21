export const lang = 'en';
export const serviceId = 1;
export const serviceIds = [1, 0];
export const sportId = 1;
export const lineKey = 'popularBets-1';

export const fetchHashResponses = [
  {
    result: {
      hash: [
        {
          operator_hash: '588040'
        }
      ]
    }
  },
  {
    result: {
      hash: [
        {
          operator_hash: '588041'
        }
      ]
    }
  }
];

export const normalizedHeadGroupsResp = {
  1: [
    {
      marketTemplateId: 1,
      marketTemplateName: '1 X 2',
      marketTemplateWeight: 5,
      marketTypeCount: 1,
      marketTypeId: 0,
      resultTypeId: 1,
      resultTypeName: 'Full Time',
      resultTypeWeight: 1,
      sportId: 1
    },
    {
      marketTemplateId: 190,
      marketTemplateName: 'Handicaps',
      marketTemplateWeight: 13,
      marketTypeCount: 2,
      marketTypeId: 1,
      resultTypeId: 1,
      resultTypeName: 'Full Time',
      resultTypeWeight: 1,
      sportId: 1
    },
    {
      marketTemplateId: 50,
      marketTemplateName: 'Over/Under',
      marketTemplateWeight: 14,
      marketTypeCount: 1,
      marketTypeId: 1,
      resultTypeId: 1,
      resultTypeName: 'Full Time',
      resultTypeWeight: 1,
      sportId: 1
    }
  ],
  85: [] // empty CyberSport is always added in normalizer
};

export const normalizedHeadGroupsBySportId = {
  1: { 1: true, 190: true, 50: true },
  85: {}
};

export const fetchSportsResp1 = [
  {
    eventCount: 123,
    sportId: 1,
    sportName: 'Soccer',
    sportShortName: 'Soccer',
    sportSlug: 'soccer',
    sportWeigh: 2
  }
];

export const fetchSportsResp2 = [
  {
    eventCount: 321,
    sportId: 1,
    sportName: 'Soccer',
    sportShortName: 'Soccer',
    sportSlug: 'soccer',
    sportWeigh: 1
  }
];

export const fetchSportsResponses = [
  {
    serviceId: 1,
    sports: fetchSportsResp1
  },
  {
    serviceId: 0,
    sports: fetchSportsResp2
  }
];

// serviceIds are swapped because for some reason `allServiceIds` starts with IN_PLAY(1)
export const normalizedSportsResponses = {
  0: [
    {
      eventCount: 321,
      sportId: 1,
      sportName: 'Soccer',
      sportShortName: 'Soccer',
      sportSlug: 'soccer',
      sportWeigh: 1
    }
  ],
  1: [
    {
      eventCount: 123,
      sportId: 1,
      sportName: 'Soccer',
      sportShortName: 'Soccer',
      sportSlug: 'soccer',
      sportWeigh: 2
    }
  ]
};

export const stateSports = {
  sportsBookHash: ['588040', '588041'],
  sports: normalizedSportsResponses,
  isHeadGroupsLoaded: true,
  headGroups: normalizedHeadGroupsResp,
  headGroupsBySportId: normalizedHeadGroupsBySportId,
  headGroupsDataLanguage: lang,
  sportDataState: { dataCachingTime: 946684800000, isLoaded: true, lang }
};

export const fetchCategoriesResp1 = [
  {
    categoryId: 1766,
    categoryIsSummaries: null,
    categoryName: 'Summaries',
    categoryWeigh: 1,
    countryId: 376,
    eventCount: 7,
    sportId: 1
  }
];

export const fetchCategoriesResp2 = [
  {
    categoryId: 1766,
    categoryIsSummaries: null,
    categoryName: 'Summaries',
    categoryWeigh: 1,
    countryId: 376,
    eventCount: 38,
    sportId: 1
  }
];

export const fetchCategoriesResponses = [
  {
    serviceId: 1,
    categories: fetchCategoriesResp1
  },
  {
    serviceId: 0,
    categories: fetchCategoriesResp2
  }
];

export const normalizedCategoriesResp = {
  0: {
    data: {
      1766: fetchCategoriesResp2[0]
    },
    ids: [1766]
  },
  1: {
    data: {
      1766: fetchCategoriesResp1[0]
    },
    ids: [1766]
  }
};

export const fetchTournamentsResp1 = [
  {
    categoryId: 917,
    eventCount: 8,
    sportId: 1,
    tournamentId: 17137,
    tournamentIsSummaries: null,
    tournamentName: 'Premier League',
    tournamentWeigh: 1
  }
];

export const fetchTournamentsResp2 = [
  {
    categoryId: 917,
    eventCount: 21,
    sportId: 1,
    tournamentId: 17137,
    tournamentIsSummaries: null,
    tournamentName: 'Premier League',
    tournamentWeigh: 1
  }
];

export const fetchTournamentsResponses = [
  {
    serviceId: 1,
    tournaments: fetchTournamentsResp1
  },
  {
    serviceId: 0,
    tournaments: fetchTournamentsResp2
  }
];

export const normalizedTournamentsResponses = {
  0: {
    data: {
      17137: fetchTournamentsResp2[0]
    },
    ids: [17137]
  },
  1: {
    data: {
      17137: fetchTournamentsResp1[0]
    },
    ids: [17137]
  }
};

export const storeCategoriesAndTournaments = {
  isTournamentCategoryReady: true,
  categories: normalizedCategoriesResp,
  categoriesIdsBySportId: {
    1: {
      0: [1766],
      1: [1766]
    }
  },
  categoriesBySportId: {
    [sportId]: { normalizedCategories: normalizedCategoriesResp, lang }
  },
  categoriesAndTournamentsDataState: {
    [sportId]: { isLoaded: true, lang, dataCachingTime: 946684800000 }
  },
  tournaments: normalizedTournamentsResponses
};

export const tournamentsIdsByServiceId = {};

export const fetchHeadGroupsResp = [
  {
    marketTemplateId: 1,
    marketTemplateName: '1 X 2',
    marketTemplateWeight: 5,
    marketTypeCount: 1,
    marketTypeId: 0,
    resultTypeId: 1,
    resultTypeName: 'Full Time',
    resultTypeWeight: 1,
    sportId: 1
  },
  {
    marketTemplateId: 190,
    marketTemplateName: 'Handicaps',
    marketTemplateWeight: 13,
    marketTypeCount: 2,
    marketTypeId: 1,
    resultTypeId: 1,
    resultTypeName: 'Full Time',
    resultTypeWeight: 1,
    sportId: 1
  },
  {
    marketTemplateId: 50,
    marketTemplateName: 'Over/Under',
    marketTemplateWeight: 14,
    marketTypeCount: 1,
    marketTypeId: 1,
    resultTypeId: 1,
    resultTypeName: 'Full Time',
    resultTypeWeight: 1,
    sportId: 1
  }
];

export const fetchMarketGroupsResp = {
  result: [
    {
      marketGroupId: 30050,
      marketGroupIsHead: 'no',
      marketGroupName: 'Main'
    },
    {
      marketGroupId: 9,
      marketGroupIsHead: 'yes',
      marketGroupName: 'Principal'
    }
  ]
};

export const fetchEventResp = {
  result: [
    {
      categoryId: 938,
      categoryIsSummaries: false,
      categoryName: 'England',
      categoryWeigh: 21,
      countryId: 2,
      eventId: 31337,
      eventBroadcastUrl: null
    }
  ]
};

export const fetchEventsResp = {
  result: [
    {
      categoryId: 1015,
      categoryIsSummaries: false,
      categoryName: 'China',
      categoryWeigh: 230,
      countryId: 114,
      eventBroadcastUrl: null,
      eventId: 8675309
    }
  ]
};

export const normalizedEventsResp = {
  events: {
    8675309: {
      categoryId: 1015,
      categoryIsSummaries: false,
      categoryName: 'China',
      categoryWeigh: 230,
      countryId: 114,
      eventBroadcastUrl: null,
      eventId: 8675309
    }
  },
  eventsIds: [8675309],
  eventsMarketsIds: { 8675309: [] },
  markets: {},
  outcomes: {}
};

export const stateEvents = {
  events: normalizedEventsResp.events,
  isEventsLoaded: true,
  lines: {
    [lineKey]: {
      eventsIds: [8675309],
      eventsMarketsIds: { 8675309: [] },
      isAllEventsLoaded: true,
      offset: 1
    }
  },
  markets: normalizedEventsResp.markets,
  outcomes: normalizedEventsResp.outcomes
};

export const fetchPopularBetsEventsResp = {
  sports: [
    {
      eventCount: 14,
      events: [
        {
          categoryId: 938,
          categoryIsSummaries: false,
          categoryName: 'England',
          categoryWeigh: 21,
          countryId: 2,
          eventId: 31337,
          sportId: 1
        }
      ],
      sportId: 1,
      sportName: 'Soccer',
      sportShortName: 'Soccer',
      sportSlug: 'soccer',
      sportWeigh: 1
    }
  ]
};

export const normalizedPopularEvents = {
  events: {
    31337: {
      categoryId: 938,
      categoryIsSummaries: false,
      categoryName: 'England',
      categoryWeigh: 21,
      countryId: 2,
      eventId: 31337,
      sportId: 1
    }
  },
  eventsIds: [31337],
  eventsMarketsIds: { 31337: [] },
  markets: {},
  outcomes: {}
};

export const statePopularBetEvents = {
  events: normalizedPopularEvents.events,
  isEventsLoaded: true,
  lines: {
    [lineKey]: {
      eventsIds: [31337],
      eventsMarketsIds: { 31337: [] },
      isAllEventsLoaded: true,
      offset: 1
    }
  },
  markets: normalizedPopularEvents.markets,
  outcomes: normalizedPopularEvents.outcomes,
  isLoadedPopularEvents: true,
  popularBetEvents: {
    1: {
      lang: 'en',
      sports: fetchPopularBetsEventsResp.sports
    }
  }
};

export const fetchCmsPresetsResp = [
  {
    enabled: true,
    from: '2021-11-29T11:15:00.000Z',
    to: '2021-11-29T15:30:00.000Z',
    presetName: 'alians-obolon',
    source: 'events'
  }
];

export const normalizedPresetsResp = [
  {
    enabled: true,
    events: [],
    from: '2021-11-29T11:15:00.000Z',
    presetId: 'alians-obolon',
    presetName: 'alians-obolon',
    source: 'events',
    to: '2021-11-29T15:30:00.000Z',
    tournaments: []
  }
];

export const statePresets = {
  topEvents: normalizedPresetsResp,
  topEventsDataState: {
    isLoaded: true,
    dataCachingTime: 946684800000
  }
};

export const fetchEventMarketsResp = {
  result: [
    {
      eventId: 36732723,
      marketHasParam: false,
      marketId: 1068653011,
      marketName: '1 X 2',
      marketOrder: '00500001000100000000',
      marketSuspend: false,
      marketTemplateId: 1,
      marketTemplateViewId: 2,
      marketTemplateViewSchema: null,
      marketTemplateWeigh: 5,
      outcomes: [
        {
          outcomeCoef: 2.37,
          outcomeId: 3434553066
        }
      ]
    }
  ]
};

export const fetchTopLiveEventsResp = {
  events: [
    {
      categoryId: 1015,
      categoryIsSummaries: false,
      categoryName: 'China',
      categoryWeigh: 230,
      countryId: 114,
      eventBroadcastUrl: null
    },
    {
      categoryId: 1015,
      categoryIsSummaries: false,
      categoryName: 'China',
      categoryWeigh: 230,
      countryId: 114,
      eventBroadcastUrl: null
    }
  ]
};

export const fetchTeasers2Resp = [
  {
    availableInLive: true,
    categoryId: 938,
    createdAt: '2021-12-15T14:51:53.615Z',
    enabled: true,
    eventId: 36732743,
    id: '61ba0109a909a33876106fee',
    marketId: 1068652369,
    marketTemplateId: 1,
    createdBy: '60632b45b1cdd5f84d11a319',
    resultTypeId: 1,
    scrollDelay: 5,
    serviceId: 0,
    sportId: 1,
    teaserName: 'arsenal-west_ham',
    tournamentId: 17296,
    updatedAt: '2021-12-15T14:51:53.615Z',
    updatedBy: '60632b45b1cdd5f84d11a319'
  }
];

export const fetchTeaserEventsResp = {
  teasers: [
    {
      categoryId: 938,
      categoryName: 'England',
      categoryWeigh: 21,
      countryId: 2,
      eventBroadcastUrl: null,
      eventDt: 1639598400,
      eventEdition: 2802,
      eventEnetId: null,
      eventId: 36732743,
      eventLinePosition: 22589,
      eventName: 'Arsenal - West Ham United',
      eventResultName: null,
      eventResultShortName: null,
      eventResultTotal: null,
      eventServing: null,
      eventTag: ['top_live'],
      eventTimer: null,
      eventWeigh: 100,
      isAvailableInLive: true,
      marketId: 1068652369,
      marketTemplateId: 1,
      resultTypeId: 1,
      serviceId: 0,
      sportId: 1,
      sportName: 'Soccer',
      sportWeigh: 1,
      tournamentId: 17296,
      tournamentName: 'Premier League',
      tournamentWeigh: 1
    }
  ]
};

export const fetchBettingTipsResp = {
  data: {
    items: [
      {
        market_template_id: 1,
        outcome_type_id: 1,
        result_type_id: 1,
        m_code: 'MATCH_1X2',
        market_id: 1448238138,
        outcome_id: 3693236646,
        recommendation_text: {
          default:
            'Paris Saint-Germain has won 4 out of 6 last games of this tournament.',
          ukr: 'Paris Saint-Germain виграв 4 з 6 останніх матчів цього турніру.'
        },
        event_id: 42122562
      }
    ]
  }
};
