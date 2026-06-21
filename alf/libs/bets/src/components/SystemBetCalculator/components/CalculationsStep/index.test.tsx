import { render } from '@testing-library/react';
import { CalculationsStep } from './CalculationsStep';

jest.mock('@alf/uikit', () => ({
  Box: () => <div />
}));

jest.mock('../../common/CalculationsTable/CalculationsTable', () => ({
  CalculationsTable: () => <div />
}));

jest.mock('../../common/StepLabel/StepLabel', () => ({
  StepLabel: () => <div />
}));

describe('bets/components/SystemBetCalculator/CalculationsStep', () => {
  it('should render CalculationsStep', () => {
    const { container } = render(
      <CalculationsStep systemX={1} systemY={2} amount={10} eventOdds={[]} />
    );

    expect(container).toMatchSnapshot();
  });
});
