export const invalidValueSegments = [
  {
    haveNotThisValue: true
  }
];

export const userGroupSegments = [
  {
    techFields: {
      segmentName: 'userGroup_guest'
    },
    userGroup: 'guest'
  },
  {
    techFields: {
      segmentName: 'userGroup_user'
    },
    userGroup: 'user'
  }
];

export const registrationSegments = [
  {
    techFields: {
      segmentName: 'registration_short'
    },
    registration: 'short'
  },
  {
    techFields: {
      segmentName: 'registration_full'
    },
    registration: 'full'
  }
];

export const vipSegments = [
  {
    vip: ['VipCash', 'VipSupport'],
    techFields: { segmentName: 'vip_test', showForVip: 'listOfVip' }
  }
];

export const countriesSegments = [
  {
    countries: ['en', 'hr'],
    techFields: {
      segmentName: 'countries_en_hr_test',
      showForCountries: 'listOfCountries'
    }
  },
  {
    countries: ['ua', 'ro'],
    techFields: {
      segmentName: 'countries_ua_ro_test',
      showForCountries: 'listOfCountries'
    }
  },
  {
    countries: ['us', 'ml'],
    techFields: {
      segmentName: 'countries_us_ml_test',
      showForCountries: 'allCountriesExcept'
    }
  },
  {
    countries: ['az', 'br'],
    techFields: {
      segmentName: 'countries_az_br_test',
      showForCountries: 'allCountriesExcept'
    }
  }
];

export const languagesSegments = [
  {
    languages: ['en', 'hr'],
    techFields: { showForLanguages: 'listOfLanguages', segmentName: 'segm1' }
  },
  {
    languages: ['ua', 'ro'],
    techFields: { showForLanguages: 'listOfLanguages', segmentName: 'segm2' }
  },
  {
    languages: ['us', 'ml'],
    techFields: { showForLanguages: 'allLanguagesExcept', segmentName: 'segm3' }
  },
  {
    languages: ['az', 'br'],
    techFields: { showForLanguages: 'allLanguagesExcept', segmentName: 'segm4' }
  }
];

export const balanceSegments = [
  {
    techFields: {
      segmentName: 'balance_0_100'
    },
    balanceFrom: 0,
    balanceTo: 100
  },
  {
    techFields: {
      segmentName: 'balance_50_100'
    },
    balanceFrom: 50,
    balanceTo: 100
  },
  {
    techFields: {
      segmentName: 'balance_200_300'
    },
    balanceFrom: 200,
    balanceTo: 300
  }
];

export const groupSegments = [
  {
    techFields: {
      segmentName: 'group_casino'
    },
    group: 'casino'
  }
];

export const afilliateSegments = [
  {
    techFields: {
      segmentName: 'affiliateID_1_2'
    },
    affiliateID: ['1', '2']
  },
  {
    techFields: {
      segmentName: 'creativeID_1_2'
    },
    creativeID: ['1', '2']
  },
  {
    techFields: {
      segmentName: 'siteTrackerID_1_2'
    },
    siteTrackerID: ['1', '2']
  },
  {
    techFields: {
      segmentName: 'anidZoneID_1_2'
    },
    anidZoneID: ['1', '2']
  }
];

export const segments = [
  {
    registration: 'short',
    userGroup: 'all',
    vip: [],
    userDeposited: 'all',
    showForCountries: 'allCountries',
    showForLanguages: 'allLanguages',
    betsOn: [],
    mobileApp: 'both',
    countries: [],
    languages: [],
    segmentName: '3_Registration Short',
    balanceFrom: null,
    balanceTo: null
  },
  {
    registration: 'all',
    userGroup: 'all',
    vip: [],
    userDeposited: 'all',
    showForCountries: 'allCountries',
    showForLanguages: 'allLanguages',
    betsOn: [],
    mobileApp: 'both',
    countries: [],
    languages: [],
    _id: '60dc8274cc44ac5fc0899b62',
    segmentName: '4_[1, 7211 user balance]',
    balanceFrom: 1,
    balanceTo: 7211
  },
  {
    registration: 'all',
    userGroup: 'guest',
    vip: [],
    userDeposited: 'all',
    showForCountries: 'allCountries',
    showForLanguages: 'allLanguages',
    betsOn: [],
    mobileApp: 'both',
    countries: [],
    languages: [],
    segmentName: '5_Guest',
    balanceFrom: null,
    balanceTo: null
  },
  {
    registration: 'all',
    userGroup: 'all',
    vip: [],
    userDeposited: 'all',
    showForCountries: 'allCountries',
    showForLanguages: 'allLanguages',
    betsOn: [],
    mobileApp: 'both',
    countries: [],
    languages: [],
    segmentName: '2_Site (Tracker) ID',
    balanceFrom: null,
    balanceTo: null,
    siteTrackerID: '2923'
  }
];
