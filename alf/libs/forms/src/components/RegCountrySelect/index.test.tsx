import { render } from '@testing-library/react';
import RegCountrySelect from './index';

type MockData = {
  registrationCountries: {
    countryName: string;
    iso1Code: string;
  }[];
};

jest.mock('@namespace/common/src/store/reference', () => ({
  useReferenceStore: jest
    .fn()
    .mockImplementation((keys: keyof MockData | (keyof MockData)[]) => {
      const data: MockData = {
        registrationCountries: [
          {
            countryName: 'Ukraine',
            iso1Code: 'UK'
          }
        ]
      };

      if (Array.isArray(keys)) {
        return keys.reduce<Partial<MockData>>((acc, key) => {
          acc[key] = data[key];
          return acc;
        }, {});
      }

      return data[keys] ?? {};
    })
}));

jest.mock('../../common/SelectField', () => ({
  __esModule: true,
  default: ({ ...props }) => <select {...props} />
}));

describe('forms/src/components/RegCountrySelect', () => {
  it('should render correctly', () => {
    const { container } = render(<RegCountrySelect name="" formProps={{}} />);
    expect(container).toMatchSnapshot();
  });
});
