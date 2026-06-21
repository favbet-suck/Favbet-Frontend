import { render } from '@testing-library/react';
import { TimerCounter } from './index';

describe('libs/sports/scr/common/TimerCounter', () => {
  it('should render "event-live-timer"', () => {
    const { container } = render(
      <TimerCounter
        timer2={true}
        eventTimerCounter="1"
        eventTimerCounter2="2"
      />
    );

    const result = container.querySelector('[data-role="event-live-timer"]');

    expect(result).toBeInTheDocument();
  });
});
