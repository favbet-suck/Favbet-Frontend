import { render, screen } from '@testing-library/react';
import { Button } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';
import { HistoryButton } from './index';

jest.mock('@alf/uikit', () => ({
  Button: jest.fn(({ children, ...props }) => (
    <button
      data-testid="history-button"
      data-role={props['data-role']}
      {...props}
    >
      {children}
    </button>
  ))
}));

describe('HistoryButton', () => {
  const mockButton = Button as unknown as jest.Mock;

  const defaultProps = {
    link: '/history',
    title: 'View History'
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with required props', () => {
    render(<HistoryButton {...defaultProps} />);

    expect(screen.getByTestId('history-button')).toBeInTheDocument();
    expect(screen.getByText('View History')).toBeInTheDocument();
  });

  it('should pass correct props to Button component', () => {
    render(<HistoryButton {...defaultProps} />);

    expect(mockButton).toHaveBeenCalledWith(
      {
        size: 'm',
        actionType: 'color3',
        intent: 'quaternary',
        children: 'View History',
        'data-role': 'funds-bonus-history-button',
        component: LocalizedLink,
        to: '/history',
        className: expect.any(String)
      },
      undefined
    );
  });

  it('should pass link prop to Button as "to" prop', () => {
    render(<HistoryButton {...defaultProps} />);

    expect(mockButton).toHaveBeenCalledWith(
      expect.objectContaining({
        to: '/history',
        component: LocalizedLink
      }),
      undefined
    );
  });

  it('should display the provided title', () => {
    render(<HistoryButton link="/test" title="Custom Title" />);

    expect(screen.getByText('Custom Title')).toBeInTheDocument();
  });
});
