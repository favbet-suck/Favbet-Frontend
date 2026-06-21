import { render } from '@testing-library/react';
import EventState from './index';

jest.mock('../../store', () => ({
  useEventField: jest.fn().mockReturnValue({
    eventResultName: 'eventResultName'
  }),
  useEventFields: jest.fn().mockReturnValue({
    eventStatusType: 'inprogress',
    eventTimer: { timer: 1, timer2: 2, timerVector: 'up', action: 'start' },
    eventResultId: 3,
    sportId: 1
  })
}));
jest.mock('../../hooks/useLiveEventState', () => ({
  useLiveEventState: jest.fn().mockReturnValue({
    emptyStateText: 'empty-text',
    labelText: 'label-text'
  })
}));

describe('libs/sports/src/common/EventState', () => {
  it('should render "event-period"', () => {
    const { container } = render(<EventState eventId={1} lineView="button" />);

    const result = container.querySelector('[data-role="event-period"]');

    expect(result).toBeInTheDocument();
  });
});
