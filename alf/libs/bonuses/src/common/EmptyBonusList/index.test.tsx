import { fireEvent, render, screen } from '@testing-library/react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { EmptyBonusList } from './index';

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
  )),
  Button: jest.fn(({ children, onClick, ...props }) => (
    <button onClick={onClick} data-testid="refresh-button" {...props}>
      {children}
    </button>
  ))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Image: jest.fn((props) => (
    <img
      data-testid="empty-bonus-icon"
      data-role={props['data-role']}
      alt={props.alt}
    />
  ))
}));

describe('EmptyBonusList', () => {
  const mockT = jest.fn();
  const mockUseI18n = useI18n as jest.Mock;
  const mockAText = AText as unknown as jest.Mock;
  const mockBox = Box as unknown as jest.Mock;
  const mockImage = Image as jest.Mock;

  beforeEach(() => {
    mockT.mockImplementation((key: string) => key);
    mockUseI18n.mockReturnValue({ t: mockT });
    jest.clearAllMocks();
  });

  it('should render with required title prop', () => {
    render(<EmptyBonusList title="No bonuses" />);

    expect(screen.getByTestId('empty-bonus-icon')).toBeInTheDocument();
  });

  it('should render bonus image when isEmptyByFilter is false', () => {
    render(<EmptyBonusList title="Test" />);

    expect(mockImage).toHaveBeenCalledWith(
      {
        name: 'general/bonus',
        className: expect.any(String),
        alt: 'Test',
        'data-role': 'empty-bonus-image'
      },
      undefined
    );
  });

  it('should render looking_for image when isEmptyByFilter is true', () => {
    render(<EmptyBonusList title="Test" isEmptyByFilter={true} />);

    expect(mockImage).toHaveBeenCalledWith(
      {
        name: 'general/looking_for',
        className: expect.any(String),
        alt: 'Test',
        'data-role': 'empty-bonus-image'
      },
      undefined
    );
  });

  it('should pass correct props to AText component', () => {
    render(<EmptyBonusList title="Test Title" />);

    expect(mockAText).toHaveBeenCalledWith(
      {
        breed: 'RU',
        size: 'm',
        color: 'po_txt_color_3',
        className: expect.any(String),
        'data-role': 'empty-bonus-title',
        children: 'Test Title'
      },
      undefined
    );
  });

  it('should render refresh button when onRefreshClick is provided', () => {
    const mockOnRefresh = jest.fn();
    render(<EmptyBonusList title="Test" onRefreshClick={mockOnRefresh} />);

    expect(screen.getByTestId('refresh-button')).toBeInTheDocument();
    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.button.refresh'
    );
  });

  it('should not render refresh button when onRefreshClick is not provided', () => {
    render(<EmptyBonusList title="Test" />);

    expect(screen.queryByTestId('refresh-button')).not.toBeInTheDocument();
  });

  it('should handle refresh button click', () => {
    const mockOnRefresh = jest.fn();
    render(<EmptyBonusList title="Test" onRefreshClick={mockOnRefresh} />);

    fireEvent.click(screen.getByTestId('refresh-button'));

    expect(mockOnRefresh).toHaveBeenCalled();
  });

  it('should handle custom className', () => {
    render(<EmptyBonusList title="Test" className="custom-class" />);

    expect(mockBox).toHaveBeenCalledWith(
      expect.objectContaining({
        className: expect.stringContaining('custom-class'),
        'data-role': 'empty-bonus-list'
      }),
      undefined
    );
  });
});
