import { fireEvent, render, screen } from '@testing-library/react';
import { BottomSheetPopup } from './index';

jest.mock('@namespace/snippets', () => ({
  SnippetsContext: {}
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/BottomSheetPopup', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    document.body.style.overflow = 'auto';
  });

  afterEach(() => {
    document.body.style.overflow = 'auto';
  });

  it('should render BottomSheetPopup with default params', () => {
    const { container } = render(
      <BottomSheetPopup onClose={mockOnClose}>
        <div>Test content</div>
      </BottomSheetPopup>
    );

    expect(container).toMatchSnapshot();
  });

  it('should render BottomSheetPopup when isOpen is true', () => {
    const { container } = render(
      <BottomSheetPopup isOpen={true} onClose={mockOnClose}>
        <div>Test content</div>
      </BottomSheetPopup>
    );

    expect(container).toMatchSnapshot();
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('should render children content', () => {
    render(
      <BottomSheetPopup onClose={mockOnClose}>
        <div data-testid="test-content">Test content</div>
      </BottomSheetPopup>
    );

    expect(screen.getByTestId('test-content')).toBeInTheDocument();
  });

  it('should not call onClose when clicking inside the content', () => {
    render(
      <BottomSheetPopup onClose={mockOnClose}>
        <div data-testid="inner-content">Test content</div>
      </BottomSheetPopup>
    );

    fireEvent.click(screen.getByTestId('inner-content'));
    expect(mockOnClose).not.toHaveBeenCalled();
  });

  it('should set document body overflow to hidden when isOpen is true', () => {
    render(
      <BottomSheetPopup isOpen={true} onClose={mockOnClose}>
        <div>Test content</div>
      </BottomSheetPopup>
    );

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('should restore document body overflow when component unmounts', () => {
    const { unmount } = render(
      <BottomSheetPopup isOpen={true} onClose={mockOnClose}>
        <div>Test content</div>
      </BottomSheetPopup>
    );

    expect(document.body.style.overflow).toBe('hidden');

    unmount();

    expect(document.body.style.overflow).toBe('auto');
  });

  it('should restore document body overflow when isOpen changes to false', () => {
    const { rerender } = render(
      <BottomSheetPopup isOpen={true} onClose={mockOnClose}>
        <div>Test content</div>
      </BottomSheetPopup>
    );

    expect(document.body.style.overflow).toBe('hidden');

    rerender(
      <BottomSheetPopup isOpen={false} onClose={mockOnClose}>
        <div>Test content</div>
      </BottomSheetPopup>
    );

    expect(document.body.style.overflow).toBe('auto');
  });

  it('should handle multiple children', () => {
    render(
      <BottomSheetPopup onClose={mockOnClose}>
        <div data-testid="child-1">Child 1</div>
        <div data-testid="child-2">Child 2</div>
        <div data-testid="child-3">Child 3</div>
      </BottomSheetPopup>
    );

    expect(screen.getByTestId('child-1')).toBeInTheDocument();
    expect(screen.getByTestId('child-2')).toBeInTheDocument();
    expect(screen.getByTestId('child-3')).toBeInTheDocument();
  });

  it('should handle empty children', () => {
    const { container } = render(
      <BottomSheetPopup onClose={mockOnClose}>{null}</BottomSheetPopup>
    );
    expect(container).toMatchSnapshot();
  });
});
