import { render } from '@testing-library/react';
import { StepLabel } from './StepLabel';

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: () => <div />
}));

describe('bets/components/SystemBetCalculator/StepLabel', () => {
  it('should render StepLabel', () => {
    const { container } = render(
      <StepLabel labelText="1" text="step1.label" />
    );

    expect(container).toMatchSnapshot();
  });
});
