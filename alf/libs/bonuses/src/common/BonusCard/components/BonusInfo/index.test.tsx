import { render, screen } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { BonusProgressDetails } from '../../../BonusProgressDetails';
import { BonusInfo } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children, ...props }) => (
    <span
      data-testid={props['data-testid']}
      data-role={props['data-role']}
      {...props}
    >
      {children}
    </span>
  )),
  Box: jest.fn(({ children, ...props }) => (
    <div
      data-role={props['data-role'] || props['data-role']}
      className={props.className}
      {...props}
    >
      {children}
    </div>
  ))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: jest.fn((props) => <span data-role={props['data-role']} />)
}));

jest.mock('../../../BonusProgressDetails', () => ({
  BonusProgressDetails: jest.fn(() => (
    <div data-testid="bonus-progress-details" />
  ))
}));

describe('BonusInfo', () => {
  const mockT = jest.fn();
  const mockUseI18n = useI18n as jest.Mock;
  const mockBonusProgressDetails = BonusProgressDetails as jest.Mock;

  const mockDetailsList = [
    { name: 'Min deposit:', value: '10.00 USD', isBonusAmount: true },
    { name: 'Cashback:', value: '47.17%' }
  ];

  const defaultProps = {
    name: 'Test Bonus',
    detailsList: mockDetailsList,
    isBonusDetailsLinkVisible: false,
    status: 'available'
  };

  beforeEach(() => {
    mockT.mockImplementation((key, fallback) => fallback || key);
    mockUseI18n.mockReturnValue({ t: mockT });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render bonus name and progress details', () => {
    render(<BonusInfo {...defaultProps} />);

    const bonusName = screen.getByTestId('bonus-name');
    const progressDetails = screen.getByTestId('bonus-progress-details');

    expect(bonusName).toHaveTextContent('Test Bonus');
    expect(progressDetails).toBeInTheDocument();
  });

  it('should call translation with CRM bonus key when isBsBonus is false', () => {
    render(<BonusInfo {...defaultProps} id={123} isBsBonus={false} />);

    expect(mockT).toHaveBeenCalledWith(
      'content.bonus.template.name.123',
      'Test Bonus'
    );
  });

  it('should call translation with BS bonus key when isBsBonus is true', () => {
    render(<BonusInfo {...defaultProps} id={456} isBsBonus={true} />);

    expect(mockT).toHaveBeenCalledWith(
      'content.bonus.template.name.bs.456',
      'Test Bonus'
    );
  });

  it('should pass props to BonusProgressDetails', () => {
    render(<BonusInfo {...defaultProps} />);

    expect(mockBonusProgressDetails).toHaveBeenCalledWith(
      expect.objectContaining({
        detailsList: mockDetailsList,
        status: 'available'
      }),
      undefined
    );
  });

  it('should render details link when isBonusDetailsLinkVisible is true', () => {
    const { container } = render(
      <BonusInfo
        {...defaultProps}
        isBonusDetailsLinkVisible={true}
        cardType="funds"
      />
    );

    const detailsLink = container.querySelector(
      '[data-role="bonus-details-link"]'
    );
    const detailsIcon = container.querySelector(
      '[data-role="bonus-details-icon"]'
    );

    expect(detailsLink).toBeInTheDocument();
    expect(detailsIcon).toBeInTheDocument();
    expect(mockT).toHaveBeenCalledWith('bonuses.bonusCard.funds.details');
  });

  it('should not render details link when isBonusDetailsLinkVisible is false', () => {
    const { container } = render(
      <BonusInfo {...defaultProps} isBonusDetailsLinkVisible={false} />
    );

    const detailsLink = container.querySelector(
      '[data-role="bonus-details-link"]'
    );
    expect(detailsLink).not.toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const customClass = 'custom-bonus-info';
    const { container } = render(
      <BonusInfo {...defaultProps} className={customClass} />
    );

    const infoContainer = container.querySelector(
      '[data-role="bonus-info-container"]'
    );
    expect(infoContainer).toHaveClass(customClass);
  });

  it('should handle empty name gracefully', () => {
    render(<BonusInfo {...defaultProps} name="" />);

    const bonusName = screen.getByTestId('bonus-name');
    expect(bonusName).toBeInTheDocument();
  });
});
