import { render } from '@testing-library/react';
import clsx from 'clsx';
import {
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap
} from '@namespace/bonuses';
import StatusLabel from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/bonuses', () => ({
  bonusesActions: {},
  bonusSystemStates: {
    COMPLETED: 'completed'
  },
  bsBonusesAggregatedStatusesMap: {
    completed: 'completedBS'
  }
}));

describe('libs/bonuses/common/StatusLabel', () => {
  const mockStatus = 'ACTIVE';
  const completedStatus =
    bsBonusesAggregatedStatusesMap[bonusSystemStates.COMPLETED];

  it('Renders Box with correct class names', () => {
    const { container } = render(
      <StatusLabel
        status={mockStatus}
        className="custom-class"
        allRounded={true}
      />
    );

    const boxElement = container.firstChild;
    expect(boxElement).toHaveClass(clsx('custom-class', 'allRounded'));
  });

  it('Renders AText with the correct translated status', () => {
    const { getByText } = render(<StatusLabel status={mockStatus} />);

    const textElement = getByText(
      `web.personaloffice.bonuses.status.${mockStatus}`
    );
    expect(textElement).toBeInTheDocument();
  });

  it("Displays 'completed' when status matches COMPLETED", () => {
    const { getByText } = render(<StatusLabel status={completedStatus} />);

    const textElement = getByText(
      'web.personaloffice.bonuses.status.completed'
    );
    expect(textElement).toBeInTheDocument();
  });
});
