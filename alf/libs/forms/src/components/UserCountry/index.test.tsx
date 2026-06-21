import { render } from '@testing-library/react';
import { useReferenceStore } from '@namespace/common/src/store/reference';
import { getCountryById } from '@namespace/helpers';
import { useUserStore } from '@namespace/user/src/store';
import UserCountry from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getCountryById: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  Label: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Input: ({ ...props }) => <input {...props} />,
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  AText: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Flag: ({ ...props }) => global.mockComponent('Flag')(props)
}));

const mockGetCountryById = getCountryById as jest.Mock;
describe('forms/src/components/UserCountry', () => {
  it('should render with name=test', async () => {
    const countries = ['Ukraine', 'Croatia'] as unknown as {
      iso1Code?: string | undefined;
      countryName?: string | undefined;
    }[];
    const countryId = 1;
    useUserStore.setState({ countryId });
    useReferenceStore.setState({ countries });
    mockGetCountryById.mockReturnValue({
      iso1Code: 'UA',
      countryName: 'Ukraine'
    });
    const { container } = render(<UserCountry name="test" label="label" />);
    expect(getCountryById).toHaveBeenCalledTimes(1);
    expect(getCountryById).toHaveBeenCalledWith(countries, countryId);
    expect(container).toMatchSnapshot();
  });

  it('should render without props', async () => {
    const countryId = 0;
    useUserStore.setState({ countryId });
    useReferenceStore.setState({ countries: [] });

    const { container } = render(<UserCountry />);
    expect(container).toMatchSnapshot();
  });
});
