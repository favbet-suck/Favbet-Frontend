import { render } from '@testing-library/react';
import EventComments from './index';

jest.mock('../../store', () => ({
  useEventFields: jest.fn().mockReturnValue({
    eventCommentTemplateComment: ['comment1', 'comment2'],
    eventStatusDescName: 'status'
  })
}));

describe('libs/sports/src/common/EventComments', () => {
  it('should render "event-{index}-comment"', () => {
    const { container } = render(<EventComments eventId={1} />);

    const result = container.querySelector('[data-role="event-1-comment"]');

    expect(result).toBeInTheDocument();
  });

  it('should render "event-status-comment"', () => {
    const { container } = render(<EventComments eventId={1} />);

    const result = container.querySelector(
      '[data-role="event-status-comment"]'
    );

    expect(result).toBeInTheDocument();
  });
});
