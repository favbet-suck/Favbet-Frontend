import { render } from '@testing-library/react';
import { MenuItem } from './index.jsx';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest
    .fn()
    .mockReturnValue([
      { role: 'application', settings: { lineViewType: 'table' } }
    ])
}));

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useMatch: jest.fn().mockReturnValue({ pathname: 'test' }),
  useLocation: jest.fn().mockReturnValue({ pathname: 'test' })
}));

jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  useGetActualPrefixForPath: jest.fn().mockReturnValue(() => {})
}));

describe('libs/sports/src/common/MenuItem', () => {
  it('should render data-role="events-counter"', () => {
    const props = {
      name: 'test',
      to: 'https://test.link/',
      count: 4,
      countryId: 12,
      onClick: jest.fn(),
      toggleMenu: jest.fn(),
      isActive: true,
      expandable: true,
      isExpanded: false,
      withCounter: true,
      withExpandIcon: false,
      withCheckbox: false,
      withPinIcon: false,
      isPinned: false,
      isCyberSport: false,
      categoryId: 12,
      className: {}
    };
    const { container } = render(<MenuItem {...props} />);
    const result = container.querySelector('[data-role="events-counter"]');
    expect(result).toBeInTheDocument();
  });
});
