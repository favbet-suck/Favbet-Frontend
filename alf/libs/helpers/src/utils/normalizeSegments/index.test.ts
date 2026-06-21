import normalizer from './index';

const initialSegments = [
  {
    registration: 'short',
    userGroup: 'user',
    vip: ['vipBetting'],
    userDeposited: 'all',
    showForCountries: 'listOfCountries',
    showForLanguages: 'listOfLanguages',
    betsOn: [],
    mobileApp: 'both',
    countries: ['en', 'ro'],
    languages: ['ua'],
    id: '60dc8274cc44ac5fc0899b62',
    segmentName: '3_Registration Short',
    siteTrackerID: '',
    balanceFrom: null,
    balanceTo: null
  },
  {
    registration: 'all',
    userGroup: 'all',
    vip: [],
    userDeposited: 'all',
    showForCountries: 'allCountriesExcept',
    showForLanguages: 'allLanguagesExcept',
    betsOn: [],
    mobileApp: 'both',
    countries: ['ro'],
    languages: ['by', 'hr'],
    id: '60dc8274cc44ac5fc0899b62',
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
    id: '60dc8274cc44ac5fc0899b62',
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
    id: '60dc8274cc44ac5fc0899b62',
    segmentName: '2_Site (Tracker) ID',
    balanceFrom: null,
    balanceTo: null,
    siteTrackerID: '2923,567',
    anidZoneID: '123,456',
    creativeID: '898,456',
    affiliateID: '677,11'
  }
];

describe('segments/store/normalizer', () => {
  it('normalizer should format initial segments array before set it to reducer', () => {
    const segments = normalizer(initialSegments);

    expect(segments).toEqual([
      {
        techFields: {
          showForLanguages: 'listOfLanguages',
          showForCountries: 'listOfCountries',
          segmentName: '3_Registration Short',
          id: '60dc8274cc44ac5fc0899b62'
        },
        registration: 'short',
        userGroup: 'user',
        vip: ['vipBetting'],
        countries: ['en', 'ro'],
        languages: ['ua']
      },
      {
        techFields: {
          showForLanguages: 'allLanguagesExcept',
          showForCountries: 'allCountriesExcept',
          segmentName: '4_[1, 7211 user balance]',
          id: '60dc8274cc44ac5fc0899b62'
        },
        countries: ['ro'],
        languages: ['by', 'hr'],
        balanceFrom: 1,
        balanceTo: 7211
      },
      {
        techFields: {
          showForLanguages: 'allLanguages',
          showForCountries: 'allCountries',
          segmentName: '5_Guest',
          id: '60dc8274cc44ac5fc0899b62'
        },
        userGroup: 'guest'
      },
      {
        techFields: {
          showForLanguages: 'allLanguages',
          showForCountries: 'allCountries',
          segmentName: '2_Site (Tracker) ID',
          id: '60dc8274cc44ac5fc0899b62'
        },
        siteTrackerID: ['2923', '567'],
        anidZoneID: ['123', '456'],
        creativeID: ['898', '456'],
        affiliateID: ['677', '11']
      }
    ]);
  });

  it('normalizer with empty segments list', () => {
    const segments = normalizer();

    expect(segments).toEqual([]);
  });

  it('normalizer with invalid segments list', () => {
    const segments = normalizer([
      // @ts-expect-error testing with invalid args
      { languages: undefined, countries: undefined }
    ]);

    expect(segments).toEqual([
      {
        techFields: {
          showForLanguages: undefined,
          showForCountries: undefined,
          segmentName: undefined,
          id: undefined
        }
      }
    ]);
  });
});
