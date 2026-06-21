import { fireEvent, render, screen } from '@testing-library/react';
import { CookieTypes } from '../../types';
import { ScrollContent } from './index';

jest.mock('../InfoContent', () => ({
  InfoContent: () => <div data-testid="info-content">Info Content</div>
}));

jest.mock('./components/CookieTypeItem', () => ({
  CookieTypeItem: () => (
    <div data-testid="cookie-type-item">Cookie Type Item</div>
  )
}));

describe('cookie-management/common/ScrollContent', () => {
  const mockClickOnList = jest.fn();
  const mockOnScrollHandler = jest.fn();
  const mockSetSelectionCookies = jest.fn();

  const mockCookieTypes: CookieTypes = {
    analytical: {
      type: 'analytical',
      title: 'Analytics Cookies',
      description: 'Analytics description',
      cookies: [
        { name: 'ga', title: 'Google Analytics', description: 'GA cookie' }
      ]
    },
    functional: {
      type: 'functional',
      title: 'Functional Cookies',
      description: 'Functional description',
      cookies: [
        { name: 'fb', title: 'Facebook Pixel', description: 'FB cookie' }
      ]
    }
  };

  const defaultProps = {
    cookieTypes: mockCookieTypes,
    customizeCookie: false,
    selectionCookies: [],
    clickOnList: mockClickOnList,
    onScrollHandler: mockOnScrollHandler,
    setSelectionCookies: mockSetSelectionCookies
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the scroll content container', () => {
    render(<ScrollContent {...defaultProps} />);

    expect(screen.getByTestId('scroll-content')).toBeInTheDocument();
  });

  it('renders all cookie type items when customizeCookie is true', () => {
    render(<ScrollContent {...defaultProps} customizeCookie={true} />);

    const cookieTypeItems = screen.getAllByTestId('cookie-type-item');
    expect(cookieTypeItems).toHaveLength(2);
  });

  it('calls onScrollHandler when scrolled', () => {
    render(<ScrollContent {...defaultProps} />);

    fireEvent.scroll(screen.getByTestId('scroll-content'));
    expect(mockOnScrollHandler).toHaveBeenCalledTimes(1);
  });

  it('forwards ref to the container element', () => {
    const ref = jest.fn();
    render(<ScrollContent {...defaultProps} ref={ref} />);

    expect(ref).toHaveBeenCalledWith(screen.getByTestId('scroll-content'));
  });
});
