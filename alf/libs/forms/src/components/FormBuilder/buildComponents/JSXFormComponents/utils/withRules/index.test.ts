import { FormValidationMap } from '@alf/validators';
import withRules from '.';

jest.mock('@alf/validators', () => ({
  createValidationRules: jest.fn((type, data) => data[type])
}));

describe('libs/forms/components/FormBuilder/buildComponents/JSXFormComponents/utils/withRules', () => {
  it('should return valid data', () => {
    const RANDOM_VALIDATION_KEY = 'randomValidationKey';
    const formValidationMap = {
      [RANDOM_VALIDATION_KEY]: 'random-validation-value'
    } as unknown as FormValidationMap;
    const item = {
      props: {
        validationTypes: [RANDOM_VALIDATION_KEY]
      }
    };
    const result = withRules({ formValidationMap })(item);
    const expected = { rules: 'random-validation-value' };

    expect(result).toStrictEqual(expected);
  });
});
