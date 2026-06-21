import { render, screen } from '@testing-library/react';
import { normalizedCrmFundsBonus } from '../../../../mocks';
import StatusLabel from '../../../StatusLabel';
import BonusImage from '../BonusImage';
import { BonusInfo } from '../BonusInfo';
import { CardContent } from './index';

jest.mock('@alf/uikit', () => ({
  Box: jest.fn(({ children, ...props }) => (
    <div data-role={props['data-role']} className={props.className} {...props}>
      {children}
    </div>
  ))
}));

jest.mock('../../../StatusLabel', () =>
  jest.fn((props) => <div data-testid="status-label" {...props} />)
);

jest.mock('../BonusImage', () => ({
  __esModule: true,
  default: jest.fn((props) => <div data-testid="bonus-image" {...props} />)
}));

jest.mock('../BonusInfo', () => ({
  BonusInfo: jest.fn((props) => <div data-testid="bonus-info" {...props} />)
}));

describe('CardContent', () => {
  const mockStatusLabel = StatusLabel as jest.Mock;
  const mockBonusImage = BonusImage as jest.Mock;
  const mockBonusInfo = BonusInfo as jest.Mock;

  const mockDetailsList = [
    { name: 'Min deposit:', value: '10.00 USD', isBonusAmount: true },
    { name: 'Cashback:', value: '47.17%' }
  ];

  const mockClassNames = {
    labelContainer: 'label-container',
    labelText: 'label-text'
  };

  const defaultProps = {
    bonus: normalizedCrmFundsBonus,
    status: 'available',
    name: 'Test Bonus',
    detailsList: mockDetailsList,
    classNames: mockClassNames,
    isBonusDetailsLinkVisible: false
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render all child components', () => {
    render(<CardContent {...defaultProps} />);

    expect(screen.getByTestId('status-label')).toBeInTheDocument();
    expect(screen.getByTestId('bonus-image')).toBeInTheDocument();
    expect(screen.getByTestId('bonus-info')).toBeInTheDocument();
  });

  it('should render Box container with correct data-role', () => {
    const { container } = render(<CardContent {...defaultProps} />);

    const cardContent = container.querySelector('[data-role="card-content"]');
    expect(cardContent).toBeInTheDocument();
  });

  it('should pass correct props to StatusLabel', () => {
    render(<CardContent {...defaultProps} />);

    expect(mockStatusLabel).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'available',
        classNames: mockClassNames
      }),
      undefined
    );
  });

  it('should pass correct props to BonusImage', () => {
    render(<CardContent {...defaultProps} imageUrl="test-image.png" />);

    expect(mockBonusImage).toHaveBeenCalledWith(
      expect.objectContaining({
        bonus: normalizedCrmFundsBonus,
        oldImageUrl: 'test-image.png'
      }),
      undefined
    );
  });

  it('should pass correct props to BonusInfo', () => {
    render(
      <CardContent
        {...defaultProps}
        id={123}
        isBsBonus={true}
        cardType="funds"
        isBonusDetailsLinkVisible={true}
      />
    );

    expect(mockBonusInfo).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Test Bonus',
        id: 123,
        status: 'available',
        detailsList: mockDetailsList,
        isBonusDetailsLinkVisible: true,
        isBsBonus: true,
        cardType: 'funds'
      }),
      undefined
    );
  });

  it('should handle default imageUrl when not provided', () => {
    render(<CardContent {...defaultProps} />);

    expect(mockBonusImage).toHaveBeenCalledWith(
      expect.objectContaining({
        oldImageUrl: ''
      }),
      undefined
    );
  });

  it('should handle optional props correctly', () => {
    render(<CardContent {...defaultProps} />);

    expect(mockBonusInfo).toHaveBeenCalledWith(
      expect.objectContaining({
        id: undefined,
        isBsBonus: undefined,
        cardType: undefined
      }),
      undefined
    );
  });

  it('should apply CSS classes based on status', () => {
    const { container } = render(
      <CardContent {...defaultProps} status="new" />
    );

    const cardContent = container.querySelector('[data-role="card-content"]');
    expect(cardContent?.className).toContain('card_new');
  });
});
