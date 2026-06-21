import { fireEvent, render, screen } from '@testing-library/react';
import { Button } from '@alf/uikit';
import { AcceptBonusButton } from './index';

jest.mock('@alf/uikit', () => ({
  Button: jest.fn(({ children, onClick, ...props }) => (
    <button
      onClick={onClick}
      data-testid={props['data-testid']}
      disabled={props.disabled}
      {...props}
    >
      {children}
    </button>
  ))
}));

describe('AcceptBonusButton', () => {
  const mockOnClick = jest.fn();
  const defaultProps = {
    status: 'available',
    onClick: mockOnClick,
    title: 'Accept Bonus',
    isRequestProcessing: false
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render button with title and handle click', () => {
    render(<AcceptBonusButton {...defaultProps} />);

    const button = screen.getByTestId('bonus-action-button');
    expect(button).toHaveTextContent('Accept Bonus');

    fireEvent.click(button);
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('should map status to correct actionType', () => {
    render(<AcceptBonusButton {...defaultProps} status="new" />);

    expect(Button).toHaveBeenCalledWith(
      expect.objectContaining({
        actionType: 'color1'
      }),
      undefined
    );
  });

  it('should use custom actionType when provided', () => {
    render(<AcceptBonusButton {...defaultProps} actionType="color4" />);

    expect(Button).toHaveBeenCalledWith(
      expect.objectContaining({
        actionType: 'color4'
      }),
      undefined
    );
  });

  it('should disable and show processing when isActivation is true', () => {
    render(<AcceptBonusButton {...defaultProps} isActivation={true} />);

    expect(Button).toHaveBeenCalledWith(
      expect.objectContaining({
        disabled: true,
        processing: true
      }),
      undefined
    );
  });

  it('should disable when isRequestProcessing is true', () => {
    render(<AcceptBonusButton {...defaultProps} isRequestProcessing={true} />);

    expect(Button).toHaveBeenCalledWith(
      expect.objectContaining({
        disabled: true
      }),
      undefined
    );
  });

  it('should pass optional props correctly', () => {
    render(
      <AcceptBonusButton
        {...defaultProps}
        fullWidth={true}
        intent="secondary"
        className="custom-class"
      />
    );

    expect(Button).toHaveBeenCalledWith(
      expect.objectContaining({
        fullWidth: true,
        intent: 'secondary',
        className: expect.stringContaining('custom-class')
      }),
      undefined
    );
  });
});
