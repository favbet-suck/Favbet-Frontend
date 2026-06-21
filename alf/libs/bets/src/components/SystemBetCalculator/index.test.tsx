import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { SystemBetCalculator } from './SystemBetCalculator';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  InfoMessage: () => <div />
}));

jest.mock('@namespace/device', () => {
  const actual = jest.requireActual('@namespace/device');
  return {
    ...actual
  };
});

jest.mock('./components/GoToMain/GoToMain', () => ({
  GoToMain: () => <div data-testid="go-to-main" />
}));

jest.mock('./components/SystemSizeAndStakeStep/SystemSizeAndStakeStep', () => ({
  SystemSizeAndStakeStep: () => <div />
}));

jest.mock('./components/EventOddsStep/EventOddsStep', () => ({
  EventOddsStep: () => <div />
}));

jest.mock('./components/CalculationsStep/CalculationsStep', () => ({
  CalculationsStep: () => <div />
}));

describe('bets/components/SystemBetCalculator', () => {
  it('should render "GoToMain"', () => {
    useDeviceStore.setState({ isDesktop: false });

    const { getByTestId } = render(<SystemBetCalculator />);
    const result = getByTestId('go-to-main');

    expect(result).toBeInTheDocument();
  });

  it('should not render "GoToMain"', () => {
    useDeviceStore.setState({ isDesktop: true });

    const { queryByTestId } = render(<SystemBetCalculator />);
    const result = queryByTestId('go-to-main');

    expect(result).not.toBeInTheDocument();
  });
});
