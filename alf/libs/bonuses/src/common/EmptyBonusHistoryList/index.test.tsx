import { render, screen } from '@testing-library/react';
import { AText, Box } from '@alf/uikit';
import { Image } from '@namespace/icons2';
import { EmptyBonusHistoryList } from './index';

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children, ...props }) => (
    <span data-role={props['data-role']} {...props}>
      {children}
    </span>
  )),
  Box: jest.fn(({ children, ...props }) => (
    <div data-role={props['data-role']} className={props.className} {...props}>
      {children}
    </div>
  ))
}));

jest.mock('@namespace/icons2', () => ({
  Image: jest.fn((props) => (
    <img
      data-testid="empty-history-icon"
      data-role={props['data-role']}
      alt={props.alt}
    />
  ))
}));

describe('EmptyBonusHistoryList', () => {
  const mockAText = AText as unknown as jest.Mock;
  const mockBox = Box as unknown as jest.Mock;
  const mockImage = Image as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with required title prop', () => {
    render(<EmptyBonusHistoryList title="No bonuses found" />);

    expect(screen.getByTestId('empty-history-icon')).toBeInTheDocument();
  });

  it('should pass correct props to Image component', () => {
    render(<EmptyBonusHistoryList title="Test Title" />);

    expect(mockImage).toHaveBeenCalledWith(
      {
        name: 'general/no_data',
        className: expect.any(String),
        alt: 'Test Title',
        'data-role': 'empty-bonus-history-image'
      },
      undefined
    );
  });

  it('should pass correct props to AText component', () => {
    render(<EmptyBonusHistoryList title="Test Title" />);

    expect(mockAText).toHaveBeenCalledWith(
      {
        breed: 'RU',
        size: 'm',
        color: 'bg_color_4',
        className: expect.any(String),
        'data-role': 'empty-bonus-history-title',
        children: 'Test Title'
      },
      undefined
    );
  });

  it('should handle custom className', () => {
    render(<EmptyBonusHistoryList title="Test" className="custom-class" />);

    expect(mockBox).toHaveBeenCalledWith(
      {
        direction: 'column',
        justify: 'start',
        align: 'center',
        className: expect.stringContaining('custom-class'),
        'data-role': 'empty-bonus-history-list',
        children: expect.any(Object)
      },
      undefined
    );
  });

  it('should use default empty className when not provided', () => {
    render(<EmptyBonusHistoryList title="Test" />);

    expect(mockBox).toHaveBeenCalledWith(
      {
        direction: 'column',
        justify: 'start',
        align: 'center',
        className: expect.not.stringContaining('undefined'),
        'data-role': 'empty-bonus-history-list',
        children: expect.any(Object)
      },
      undefined
    );
  });
});
