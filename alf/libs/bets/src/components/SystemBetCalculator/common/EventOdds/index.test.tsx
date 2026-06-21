import { render } from '@testing-library/react';
import { EventOdds } from './EventOdds';

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: () => <div />,
  AlertNotification: () => <div />,
  Button: () => <div />
}));

jest.mock('../EventOdd/EventOdd', () => () => <div />);
jest.mock('../ErrorLabel/ErrorLabel', () => () => <div />);

describe('bets/components/SystemBetCalculator/EventOdds', () => {
  it('should render EventOdds', () => {
    const { container } = render(
      <EventOdds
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
