import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { onBackToTopClick } from '../../common/BackToTop';
import { ScrollToTopButton } from './index';

jest.mock('../../common/BackToTop', () => ({
  __esModule: true,
  onBackToTopClick: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  __esModule: true,
  Icon: ({ className }: { className?: string }) => (
    <svg data-testid="arrow-icon" className={className} />
  )
}));

jest.mock('@alf/uikit', () => ({
  __esModule: true,
  Box: ({
    children,
    onClick,
    className
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
  }) => (
    <div
      data-testid="scroll-to-top-button"
      onClick={onClick}
      className={className}
    >
      {children}
    </div>
  )
}));

jest.mock('./index.module.css', () => ({
  __esModule: true,
  default: {
    container: 'container',
    background: 'background',
    arrowIcon: 'arrowIcon'
  }
}));

const setScroll = (y: number) => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
  Object.defineProperty(document.documentElement, 'scrollTop', {
    configurable: true,
    value: y
  });
};
const scroll = () => fireEvent.scroll(window);

describe('ScrollToTopButton', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    document.body.innerHTML = '';
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 800
    });
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      value: 1200
    });
    setScroll(0);
  });

  it('does not render initially (at top)', () => {
    const { queryByTestId } = render(<ScrollToTopButton />);

    expect(queryByTestId('scroll-to-top-button')).toBeNull();
  });

  it('shows when user scrolls up by at least 2px after scrolling down', () => {
    render(<ScrollToTopButton />);
    setScroll(100);
    scroll();

    expect(screen.queryByTestId('scroll-to-top-button')).toBeNull();
    setScroll(97);
    scroll();

    expect(screen.getByTestId('scroll-to-top-button')).toBeInTheDocument();
    expect(screen.getByTestId('arrow-icon')).toHaveClass('arrowIcon');
  });

  it('hides when near top (<= 20px)', () => {
    render(<ScrollToTopButton />);
    setScroll(200);
    scroll();
    setScroll(197);
    scroll();
    expect(screen.getByTestId('scroll-to-top-button')).toBeInTheDocument();

    setScroll(10);
    scroll();
    expect(screen.queryByTestId('scroll-to-top-button')).toBeNull();
  });

  it('hides when footer back-to-top button is visible in viewport', () => {
    render(<ScrollToTopButton />);
    setScroll(200);
    scroll();
    setScroll(195);
    scroll();
    expect(screen.getByTestId('scroll-to-top-button')).toBeInTheDocument();

    const footerBtn = document.createElement('div');
    footerBtn.setAttribute('data-role', 'footer-back-to-top-button');
    document.body.appendChild(footerBtn);

    jest.spyOn(footerBtn, 'getBoundingClientRect').mockReturnValue({
      top: 100,
      left: 100,
      right: 200,
      bottom: 150,
      width: 100,
      height: 50,
      x: 100,
      y: 100,
      toJSON: () => ({})
    } as DOMRect);

    scroll();
    expect(screen.queryByTestId('scroll-to-top-button')).toBeNull();
  });

  it('invokes onBackToTopClick when clicked', () => {
    render(<ScrollToTopButton />);
    setScroll(200);
    scroll();
    setScroll(197);
    scroll();

    fireEvent.click(screen.getByTestId('scroll-to-top-button'));
    expect(onBackToTopClick).toHaveBeenCalledTimes(1);
  });
});
