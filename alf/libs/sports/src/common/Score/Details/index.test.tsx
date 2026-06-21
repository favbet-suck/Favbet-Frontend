import { render } from '@testing-library/react';
import ScoreDetails from './index';

const scoreData = [
  {
    resultTypeId: 1,
    type: 'R',
    tag: 'test',
    tagIcon: 'testTag',
    tagIconColor: 'testTagColor',
    scores: ['1:0', '2:0'],
    isShortVersion: false,
    lineView: 'button'
  },
  {
    resultTypeId: 2,
    type: 'R',
    tag: 'test',
    tagIcon: 'testTag',
    tagIconColor: 'testTagColor',
    scores: ['1:0', '2:0'],
    isShortVersion: false,
    lineView: 'button'
  }
];

describe('libs/sports/src/common/Score/Details', () => {
  it('should render "event-score-total"', () => {
    const { container } = render(
      <ScoreDetails
        scoreData={scoreData}
        isShortVersion={false}
        lineView="table"
      />
    );

    const result = container.querySelector('[data-role="event-score-total"]');

    expect(result).toBeInTheDocument();
  });

  it('should render "event-score-period"', () => {
    const { container } = render(
      <ScoreDetails
        scoreData={scoreData}
        isShortVersion={false}
        lineView="button"
      />
    );

    const result = container.querySelector('[data-role="event-score-period"]');

    expect(result).toBeInTheDocument();
  });
});
