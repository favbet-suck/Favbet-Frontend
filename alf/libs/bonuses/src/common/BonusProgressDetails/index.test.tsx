import { render, screen } from '@testing-library/react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { BonusProgressDetails } from './index';

jest.mock('clsx', () => jest.fn());

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children, ...props }) => (
    <span data-role={props['data-role']} {...props}>
      {children}
    </span>
  )),
  Box: jest.fn(({ children, ...props }) => (
    <div data-role={props['data-role']} {...props}>
      {children}
    </div>
  ))
}));

jest.mock('@namespace/common', () => ({
  Amount: jest.fn(() => <span data-testid="amount-component" />)
}));

describe('BonusProgressDetails', () => {
  const mockClsx = clsx as jest.Mock;
  const mockAText = AText as unknown as jest.Mock;
  const mockBox = Box as unknown as jest.Mock;
  const mockAmount = Amount as jest.Mock;

  const mockDetailsList = [
    {
      name: 'Min deposit:',
      value: '10.00 USD',
      isBonusAmount: true
    },
    {
      name: 'Cashback:',
      value: '47.17%',
      isBonusAmount: false
    },
    {
      name: 'Services:',
      value: 'Sports + Casino',
      isAlwaysWithoutOpacity: true
    }
  ];

  beforeEach(() => {
    mockClsx.mockImplementation((...args) => args.filter(Boolean).join(' '));
    jest.clearAllMocks();
  });

  it('should render ul container with correct attributes', () => {
    render(<BonusProgressDetails detailsList={mockDetailsList} />);

    const container = screen.getByTestId('bonus-progress-details');
    expect(container.tagName).toBe('UL');
    expect(container).toHaveAttribute('data-role', 'bonus-progress-details');
  });

  it('should render all details items', () => {
    render(<BonusProgressDetails detailsList={mockDetailsList} />);

    expect(screen.getByText('Min deposit:')).toBeInTheDocument();
    expect(screen.getByText('Cashback:')).toBeInTheDocument();
    expect(screen.getByText('Services:')).toBeInTheDocument();
  });

  it('should render Amount component when isBonusAmount is true', () => {
    const bonusAmountDetails = [
      {
        name: 'Bonus Amount:',
        value: '100.00 USD',
        isBonusAmount: true
      }
    ];

    render(<BonusProgressDetails detailsList={bonusAmountDetails} />);

    expect(screen.getByTestId('amount-component')).toBeInTheDocument();
    expect(mockAmount).toHaveBeenCalledWith(
      expect.objectContaining({
        amount: '100.00 USD',
        convertedAmountBreed: 'B',
        currentAmountBreed: 'B',
        currentCurrencyBreed: 'B',
        convertedCurrencyBreed: 'B',
        convertedAmountColor: 'po_txt_color_1',
        currentAmountColor: 'po_txt_color_1',
        'data-role': 'bonus'
      }),
      undefined
    );
  });

  it('should render AText when isBonusAmount is false', () => {
    const textDetails = [
      {
        name: 'Service:',
        value: 'Casino',
        isBonusAmount: false
      }
    ];

    render(<BonusProgressDetails detailsList={textDetails} />);

    expect(mockAText).toHaveBeenCalledWith(
      expect.objectContaining({
        breed: 'B',
        size: 's',
        color: 'po_txt_color_1',
        'data-role': 'bonus-progress-details-list-item-value',
        children: 'Casino'
      }),
      undefined
    );
  });

  it('should apply custom className', () => {
    const customClass = 'custom-details-class';
    render(
      <BonusProgressDetails
        detailsList={mockDetailsList}
        className={customClass}
      />
    );

    const container = screen.getByTestId('bonus-progress-details');
    expect(container.className).toContain(customClass);
  });

  it('should apply status-based CSS class using clsx', () => {
    const status = 'completed';
    render(
      <BonusProgressDetails detailsList={mockDetailsList} status={status} />
    );

    expect(mockClsx).toHaveBeenCalledWith([
      expect.any(String), // styles.detailsDescriptionItem
      'card_completed', // styles[`card_${status}`]
      false // isAlwaysWithoutOpacity && styles.noOpacity
    ]);
  });

  it('should apply noOpacity class when isAlwaysWithoutOpacity is true', () => {
    const detailsWithOpacity = [
      {
        name: 'Test:',
        value: 'Value',
        isAlwaysWithoutOpacity: true
      }
    ];

    render(<BonusProgressDetails detailsList={detailsWithOpacity} />);

    expect(mockClsx).toHaveBeenCalledWith([
      expect.any(String),
      'card_',
      'noOpacity' // styles.noOpacity when isAlwaysWithoutOpacity is true
    ]);
  });

  it('should handle empty detailsList', () => {
    render(<BonusProgressDetails detailsList={[]} />);

    const container = screen.getByTestId('bonus-progress-details');
    expect(container).toBeInTheDocument();
    expect(container.children).toHaveLength(0);
  });

  it('should use unique keys for list items', () => {
    const duplicateNameDetails = [
      { name: 'Amount:', value: '10 USD' },
      { name: 'Amount:', value: '20 USD' }
    ];

    render(<BonusProgressDetails detailsList={duplicateNameDetails} />);

    // Should render both items even with same name but different values
    expect(screen.getByText('10 USD')).toBeInTheDocument();
    expect(screen.getByText('20 USD')).toBeInTheDocument();
  });

  it('should pass correct props to name AText', () => {
    const singleDetail = [{ name: 'Test Name:', value: 'Test Value' }];

    render(<BonusProgressDetails detailsList={singleDetail} />);

    const nameCall = mockAText.mock.calls.find(([props]) =>
      props.children?.includes('Test Name:')
    );

    expect(nameCall).toBeTruthy();

    expect(nameCall[0]).toEqual(
      expect.objectContaining({
        breed: 'R',
        size: 's',
        color: 'po_txt_color_3',
        'data-role': 'bonus-progress-details-list-item-name',
        children: expect.arrayContaining(['Test Name:', ' '])
      })
    );
  });

  it('should render Box container for each item', () => {
    const singleDetail = [{ name: 'Test:', value: 'Value' }];

    render(<BonusProgressDetails detailsList={singleDetail} />);

    expect(mockBox).toHaveBeenCalledWith(
      expect.objectContaining({
        align: 'baseline',
        'data-role': 'bonus-progress-details-list-item-container'
      }),
      undefined
    );
  });

  it('should handle default props correctly', () => {
    render(<BonusProgressDetails detailsList={mockDetailsList} />);

    // Should work with default className='' and status=''
    const container = screen.getByTestId('bonus-progress-details');
    expect(container).toBeInTheDocument();
  });

  describe('Mixed detail types', () => {
    it('should handle combination of bonus amounts and regular text', () => {
      const mixedDetails = [
        { name: 'Amount:', value: '100 USD', isBonusAmount: true },
        { name: 'Type:', value: 'Deposit', isBonusAmount: false },
        {
          name: 'Status:',
          value: 'Active',
          isAlwaysWithoutOpacity: true
        }
      ];

      render(<BonusProgressDetails detailsList={mixedDetails} />);

      expect(screen.getByTestId('amount-component')).toBeInTheDocument();
      expect(screen.getByText('Deposit')).toBeInTheDocument();
      expect(screen.getByText('Active')).toBeInTheDocument();
    });
  });
});
