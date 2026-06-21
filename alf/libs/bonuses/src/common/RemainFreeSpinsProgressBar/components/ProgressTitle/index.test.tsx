import { render } from '@testing-library/react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { normalizedFreeSpinBonus } from '../../../../mocks';
import { ProgressTitle } from './index';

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

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

describe('ProgressTitle', () => {
  const mockT = jest.fn();
  const mockUseI18n = useI18n as jest.Mock;
  const mockAText = AText as unknown as jest.Mock;
  const mockBox = Box as unknown as jest.Mock;

  const mockBonus = {
    ...normalizedFreeSpinBonus,
    remainCount: 5,
    freespinCount: 10
  };

  beforeEach(() => {
    mockT.mockImplementation((key: string, params) =>
      params ? `${key}:${params.join(',')}` : key
    );
    mockUseI18n.mockReturnValue({ t: mockT });
    jest.clearAllMocks();
  });

  it('should render with bonus data', () => {
    render(<ProgressTitle bonus={mockBonus} />);

    expect(mockBox).toHaveBeenCalled();
    expect(mockAText).toHaveBeenCalledTimes(2);
  });

  it('should call useI18n hook', () => {
    render(<ProgressTitle bonus={mockBonus} />);

    expect(mockUseI18n).toHaveBeenCalled();
  });

  it('should render progress title label with correct props', () => {
    render(<ProgressTitle bonus={mockBonus} />);

    expect(mockAText).toHaveBeenCalledWith(
      {
        breed: 'R',
        size: 's',
        color: 'po_txt_color_3',
        className: expect.any(String),
        'data-role': 'progress-title-label',
        children: 'web.personaloffice.bonuses.remaining.bonus'
      },
      undefined
    );
  });

  it('should render progress count value with correct props', () => {
    render(<ProgressTitle bonus={mockBonus} />);

    expect(mockAText).toHaveBeenCalledWith(
      {
        breed: 'B',
        size: 's',
        color: 'po_txt_color_1',
        'data-role': 'progress-title-count-value',
        children: 'account.bonusCard.freespins.countValue:5,10'
      },
      undefined
    );
  });

  it('should call translations with correct parameters', () => {
    render(<ProgressTitle bonus={mockBonus} />);

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.remaining.bonus'
    );
    expect(mockT).toHaveBeenCalledWith(
      'account.bonusCard.freespins.countValue',
      [5, 10]
    );
  });

  it('should render Box with correct data-role', () => {
    render(<ProgressTitle bonus={mockBonus} />);

    expect(mockBox).toHaveBeenCalledWith(
      {
        'data-role': 'progress-title',
        children: expect.any(Object)
      },
      undefined
    );
  });
});
