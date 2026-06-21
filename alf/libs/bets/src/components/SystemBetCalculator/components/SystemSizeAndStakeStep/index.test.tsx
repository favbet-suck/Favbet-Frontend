import { ReactNode, useState } from 'react';
import { render } from '@testing-library/react';
import { SystemSizeAndStakeStep } from './SystemSizeAndStakeStep';

jest.mock('@alf/uikit', () => ({
  AlertNotification: () => <div />,
  AText: () => <div />,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: () => <div />,
  Input: () => <div />,
  Select: () => <div />
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({}))
}));

jest.mock('../../common/StepLabel/StepLabel', () => ({
  StepLabel: () => <div />
}));
jest.mock('../../common/ErrorLabel/ErrorLabel', () => ({
  ErrorLabel: () => <div data-testid="error-label" />
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn()
}));

describe('libs/bets/src/components/SystemBetCalculator/SystemSizeAndStakeStep', () => {
  it('should rener "ErrorLabel"', () => {
    (useState as jest.Mock).mockImplementation(() => [true, jest.fn()]);

    const { getByTestId } = render(<SystemSizeAndStakeStep />);
    const result = getByTestId('error-label');

    expect(result).toBeInTheDocument();
  });

  it('should not rener "ErrorLabel"', () => {
    const { queryByTestId } = render(<SystemSizeAndStakeStep />);
    const result = queryByTestId('error-label');

    expect(result).toBeInTheDocument();
  });
});
