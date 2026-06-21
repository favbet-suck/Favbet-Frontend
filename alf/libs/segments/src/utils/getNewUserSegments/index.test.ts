import getNewUserSegments from './index';
import {
  afilliateSegments,
  balanceSegments,
  countriesSegments,
  groupSegments,
  invalidValueSegments,
  languagesSegments,
  registrationSegments,
  userGroupSegments,
  vipSegments
} from './mock';

describe('segments/utils/getNewUserSegments', () => {
  it('getNewUserSegments should return filtered array of segments, invalid value without handler', () => {
    const { newUserSegments: res } = getNewUserSegments(
      // @ts-expect-error testing with no arguments
      invalidValueSegments,
      {}
    );
    expect(res).toEqual(invalidValueSegments);
  });

  it('getNewUserSegments should return filtered array of segments, empty segments', () => {
    // @ts-expect-error testing with no arguments
    const res = getNewUserSegments();
    expect(res).toEqual({
      allSegmentsNames: [],
      newUserSegments: [],
      userSegmentsNames: []
    });
  });

  describe('segments/utils/getNewUserSegments/userGroup', () => {
    it('getNewUserSegments should return filtered array of segments, userGroup all value', () => {
      const { newUserSegments: res } = getNewUserSegments(userGroupSegments, {
        userGroup: 'all'
      });
      expect(res).toEqual(userGroupSegments);
    });

    it('getNewUserSegments should return filtered array of segments, userGroup user value', () => {
      const { newUserSegments: res } = getNewUserSegments(userGroupSegments, {
        userGroup: 'user'
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'userGroup_user'
          },
          userGroup: 'user'
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, userGroup guest value', () => {
      const { newUserSegments: res } = getNewUserSegments(userGroupSegments, {
        userGroup: 'guest'
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'userGroup_guest'
          },
          userGroup: 'guest'
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, userGroup without value', () => {
      const { newUserSegments: res } = getNewUserSegments(
        userGroupSegments,
        {}
      );
      expect(res).toEqual([]);
    });
  });

  describe('segments/utils/getNewUserSegments/registration', () => {
    it('getNewUserSegments should return filtered array of segments, registration all value', () => {
      const { newUserSegments: res } = getNewUserSegments(
        registrationSegments,
        {
          registration: 'all'
        }
      );
      expect(res).toEqual(registrationSegments);
    });

    it('getNewUserSegments should return filtered array of segments, registration full value', () => {
      const { newUserSegments: res } = getNewUserSegments(
        registrationSegments,
        {
          registration: 'full'
        }
      );
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'registration_full'
          },
          registration: 'full'
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, registration short value', () => {
      const { newUserSegments: res } = getNewUserSegments(
        registrationSegments,
        {
          registration: 'short'
        }
      );
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'registration_short'
          },
          registration: 'short'
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, registration without value', () => {
      const { newUserSegments: res } = getNewUserSegments(
        registrationSegments,
        {}
      );
      expect(res).toEqual([]);
    });
  });

  describe('segments/utils/getNewUserSegments/vip', () => {
    it('getNewUserSegments should return filtered array of segments, vip all value', () => {
      const { newUserSegments: res } = getNewUserSegments(vipSegments, {
        vip: 'all'
      });
      expect(res).toEqual(vipSegments);
    });

    it('getNewUserSegments should return filtered array of segments, vip true value', () => {
      // @ts-expect-error testing with incorrect filter value
      const { newUserSegments: res } = getNewUserSegments(vipSegments, [
        'VipCash',
        'VipSupport'
      ]);
      expect(res).toEqual([]);
    });
  });

  describe('segments/utils/getNewUserSegments/countries', () => {
    it('getNewUserSegments should return filtered array of segments, countries all value', () => {
      const { newUserSegments: res } = getNewUserSegments(countriesSegments, {
        countries: 'all'
      });
      expect(res).toEqual(countriesSegments);
    });

    it('getNewUserSegments should return filtered array of segments, countries en value', () => {
      const { newUserSegments: res } = getNewUserSegments(countriesSegments, {
        countries: 'en'
      });
      expect(res).toEqual([
        {
          countries: ['en', 'hr'],
          techFields: {
            segmentName: 'countries_en_hr_test',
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
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, countries po value', () => {
      const { newUserSegments: res } = getNewUserSegments(countriesSegments, {
        countries: 'po'
      });
      expect(res).toEqual([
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
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, countries az value', () => {
      const { newUserSegments: res } = getNewUserSegments(countriesSegments, {
        countries: 'az'
      });
      expect(res).toEqual([
        {
          countries: ['us', 'ml'],
          techFields: {
            segmentName: 'countries_us_ml_test',
            showForCountries: 'allCountriesExcept'
          }
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, countries without value', () => {
      const { newUserSegments: res } = getNewUserSegments(
        countriesSegments,
        {}
      );
      expect(res).toEqual([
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
      ]);
    });
  });

  describe('segments/utils/getNewUserSegments/languages', () => {
    it('getNewUserSegments should return filtered array of segments, languages all value', () => {
      const { newUserSegments: res } = getNewUserSegments(languagesSegments, {
        languages: 'all'
      });
      expect(res).toEqual(languagesSegments);
    });

    it('getNewUserSegments should return filtered array of segments, languages en value', () => {
      const { newUserSegments: res } = getNewUserSegments(languagesSegments, {
        languages: 'en'
      });
      expect(res).toEqual([
        {
          languages: ['en', 'hr'],
          techFields: {
            showForLanguages: 'listOfLanguages',
            segmentName: 'segm1'
          }
        },
        {
          languages: ['us', 'ml'],
          techFields: {
            showForLanguages: 'allLanguagesExcept',
            segmentName: 'segm3'
          }
        },
        {
          languages: ['az', 'br'],
          techFields: {
            showForLanguages: 'allLanguagesExcept',
            segmentName: 'segm4'
          }
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, languages po value', () => {
      const {
        newUserSegments: res,
        userSegmentsNames,
        allSegmentsNames
      } = getNewUserSegments(languagesSegments, {
        languages: 'po'
      });
      expect(res).toEqual([
        {
          languages: ['us', 'ml'],
          techFields: {
            showForLanguages: 'allLanguagesExcept',
            segmentName: 'segm3'
          }
        },
        {
          languages: ['az', 'br'],
          techFields: {
            showForLanguages: 'allLanguagesExcept',
            segmentName: 'segm4'
          }
        }
      ]);
      expect(userSegmentsNames).toEqual(['segm3', 'segm4']);
      expect(allSegmentsNames).toEqual(['segm1', 'segm2', 'segm3', 'segm4']);
    });

    it('getNewUserSegments should return filtered array of segments, languages az value', () => {
      const { newUserSegments: res } = getNewUserSegments(languagesSegments, {
        languages: 'az'
      });
      expect(res).toEqual([
        {
          languages: ['us', 'ml'],
          techFields: {
            showForLanguages: 'allLanguagesExcept',
            segmentName: 'segm3'
          }
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, languages without value', () => {
      const { newUserSegments: res } = getNewUserSegments(
        languagesSegments,
        {}
      );
      expect(res).toEqual([
        {
          languages: ['us', 'ml'],
          techFields: {
            showForLanguages: 'allLanguagesExcept',
            segmentName: 'segm3'
          }
        },
        {
          languages: ['az', 'br'],
          techFields: {
            showForLanguages: 'allLanguagesExcept',
            segmentName: 'segm4'
          }
        }
      ]);
    });
  });

  describe('segments/utils/getNewUserSegments/balance', () => {
    it('getNewUserSegments should return filtered array of segments, balance from all to all', () => {
      const { newUserSegments: res } = getNewUserSegments(balanceSegments, {
        balanceFrom: 'all',
        balanceTo: 'all'
      });
      expect(res).toEqual(balanceSegments);
    });

    it('getNewUserSegments should return filtered array of segments, balance 30', () => {
      const { newUserSegments: res } = getNewUserSegments(balanceSegments, {
        balanceFrom: 30,
        balanceTo: 30
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'balance_0_100'
          },
          balanceFrom: 0,
          balanceTo: 100
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, balance 99', () => {
      const { newUserSegments: res } = getNewUserSegments(balanceSegments, {
        balanceFrom: 99,
        balanceTo: 99
      });
      expect(res).toEqual([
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
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, balance 140', () => {
      const { newUserSegments: res } = getNewUserSegments(balanceSegments, {
        balanceFrom: 140,
        balanceTo: 140
      });
      expect(res).toEqual([]);
    });

    it('getNewUserSegments should return filtered array of segments, balance 201', () => {
      const { newUserSegments: res } = getNewUserSegments(balanceSegments, {
        balanceFrom: 201,
        balanceTo: 201
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'balance_200_300'
          },
          balanceFrom: 200,
          balanceTo: 300
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, balance without value', () => {
      const { newUserSegments: res } = getNewUserSegments(balanceSegments, {});
      expect(res).toEqual(balanceSegments);
    });
  });

  describe('segments/utils/getNewUserSegments/afilliate', () => {
    it('getNewUserSegments should return filtered array of segments, affiliateID 1', () => {
      const { newUserSegments: res } = getNewUserSegments(afilliateSegments, {
        affiliateID: '1'
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'affiliateID_1_2'
          },
          affiliateID: ['1', '2']
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, affiliateID 3', () => {
      const { newUserSegments: res } = getNewUserSegments(afilliateSegments, {
        affiliateID: '3'
      });
      expect(res).toEqual([]);
    });

    it('getNewUserSegments should return filtered array of segments, creativeID 1', () => {
      const { newUserSegments: res } = getNewUserSegments(afilliateSegments, {
        creativeID: '1'
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'creativeID_1_2'
          },
          creativeID: ['1', '2']
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, creativeID 3', () => {
      const { newUserSegments: res } = getNewUserSegments(afilliateSegments, {
        creativeID: '3'
      });
      expect(res).toEqual([]);
    });

    it('getNewUserSegments should return filtered array of segments, siteTrackerID 1', () => {
      const { newUserSegments: res } = getNewUserSegments(afilliateSegments, {
        siteTrackerID: '1'
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'siteTrackerID_1_2'
          },
          siteTrackerID: ['1', '2']
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, siteTrackerID 3', () => {
      const { newUserSegments: res } = getNewUserSegments(afilliateSegments, {
        siteTrackerID: '3'
      });
      expect(res).toEqual([]);
    });

    it('getNewUserSegments should return filtered array of segments, anidZoneID 1', () => {
      const { newUserSegments: res } = getNewUserSegments(afilliateSegments, {
        anidZoneID: '1'
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'anidZoneID_1_2'
          },
          anidZoneID: ['1', '2']
        }
      ]);
    });

    it('getNewUserSegments should return filtered array of segments, anidZoneID 3', () => {
      const { newUserSegments: res } = getNewUserSegments(afilliateSegments, {
        anidZoneID: '3'
      });
      expect(res).toEqual([]);
    });
  });

  describe('segments/utils/getNewUserSegments/group', () => {
    it('getNewUserSegments should return filtered array of segments, group Casino', () => {
      const { newUserSegments: res } = getNewUserSegments(groupSegments, {
        group: 'casino'
      });
      expect(res).toEqual([
        {
          techFields: {
            segmentName: 'group_casino'
          },
          group: 'casino'
        }
      ]);
    });
  });
});
