import { render } from '@testing-library/react';
import { EventOddsStep } from './EventOddsStep';

jest.mock('@alf/uikit', () => ({
  Box: () => <div />
}));

jest.mock('../../common/StepLabel/StepLabel', () => ({
  StepLabel: () => <div />
}));

jest.mock('../../common/EventOdds/EventOdds', () => ({
  EventOdds: () => <div />
}));

describe('bets/components/SystemBetCalculator/EventOddsStep', () => {
  it('should render EventOddsStep', () => {
    const { container } = render(
      <EventOddsStep
        eventOdds={[]}
        onChange={jest.fn()}
        onCalculate={jest.fn()}
        onDelete={jest.fn()}
        isDisableCalcButton={false}
        isShowOddsError={false}
      />
    );

    expect(container).toMatchSnapshot();
  });
});
