import { getCitiesByRegion } from '.';

describe('packages/romania/src/components/Register/steps/PersonalInfo/InfoForm/components/Cities/utils/getCitiesByRegion', () => {
  it('should return valid cities-list', () => {
    const citiesbyRegionA = ['random-city'];
    const value = 'regionA';
    const result = getCitiesByRegion(
      [{ region: 'regionA', cities: citiesbyRegionA }],
      value
    );

    expect(result).toStrictEqual(citiesbyRegionA);
  });

  it('should return empty list for invalid region', () => {
    const citiesbyRegionA = ['random-city'];
    const invalidValue = 'random-region';
    const result = getCitiesByRegion(
      [{ region: 'regionA', cities: citiesbyRegionA }],
      invalidValue
    );
    const expected = [];

    expect(result).toStrictEqual(expected);
  });
});
