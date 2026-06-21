import { render } from '@testing-library/react';
import { GoToMain } from './GoToMain';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(() => ({
    push: jest.fn()
  }))
}));

jest.mock('@alf/uikit', () => ({
  Box: () => <div />,
  AText: () => <div />,
  Button: () => <div />
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({}))
}));

jest.mock('@namespace/icons2', () => ({
  Image: () => <div />
}));

describe('bets/components/SystemBetCalculator/GoToMain', () => {
  it('should render GoToMain', () => {
    const { container } = render(<GoToMain />);

    expect(container).toMatchSnapshot();
  });
});
