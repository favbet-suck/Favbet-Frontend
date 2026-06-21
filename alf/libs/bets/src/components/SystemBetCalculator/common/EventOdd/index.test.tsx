import { render } from '@testing-library/react';
import { EventOdd } from './EventOdd';

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: () => <div />,
  Input: () => <div />,
  Checkbox: () => <div />
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div />
}));

describe('bets/components/SystemBetCalculator/EventOdd', () => {
  it('should render EventOdd', () => {
    const { container } = render(
      <EventOdd index={0} coef="" winning={true} onChange={jest.fn()} />
    );

    expect(container).toMatchSnapshot();
  });
});
