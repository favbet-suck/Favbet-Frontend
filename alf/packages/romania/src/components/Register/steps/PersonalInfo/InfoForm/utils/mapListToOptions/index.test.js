import { mapListToOptions } from '.';

describe('packages/romania/src/components/Register/steps/PersonalInfo/InfoForm/utils/mapListToOptions', () => {
  it('should return valid list', () => {
    const items = ['randomItem'];
    const result = mapListToOptions(items);
    const expected = [{ title: 'randomItem', value: 'randomItem' }];

    expect(result).toStrictEqual(expected);
  });
});
