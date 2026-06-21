import { render } from '@testing-library/react';
import clsx from 'clsx';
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
  bonusSystemStates: {
    COMPLETED: 'completed'
  },
  bsBonusesAggregatedStatusesMap: {
    completed: 'completedBS'
  }
}));

describe('libs/bonuses/common/StatusLabel', () => {
  const mockStatus = 'ACTIVE';
  const completedStatus = 'completedBS';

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

  it('Renders with default text size when textSize prop is not provided', () => {
    const { container } = render(<StatusLabel status={mockStatus} />);

    expect(container.firstChild).toBeInTheDocument();
  });

  it('Renders with custom text size when textSize prop is provided', () => {
    const { container } = render(
      <StatusLabel status={mockStatus} textSize="m" />
    );

    expect(container.firstChild).toBeInTheDocument();
  });

  it('Applies allRounded class when allRounded is true', () => {
    const { container } = render(
      <StatusLabel status={mockStatus} allRounded={true} />
    );

    const boxElement = container.firstChild;
    expect(boxElement).toHaveClass('allRounded');
  });

  it('Does not apply allRounded class when allRounded is false', () => {
    const { container } = render(
      <StatusLabel status={mockStatus} allRounded={false} />
    );

    const boxElement = container.firstChild;
    expect(boxElement).not.toHaveClass('allRounded');
  });
});
