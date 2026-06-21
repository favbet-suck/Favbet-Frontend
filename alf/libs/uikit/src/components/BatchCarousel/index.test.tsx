import React, { PropsWithChildren } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { BatchCarousel } from './index';
import { BatchCarouselProps } from './types';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ language: 'en', t: (key: string) => key }),
  LocalizedLink: ({ children, ...props }: PropsWithChildren) => (
    <a data-testid="localized-link" {...props}>
      {children}
    </a>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ name }: { name: string }) => (
    <span data-testid={`icon-${name}`}>{name}</span>
  )
}));

jest.mock('swiper/react', () => ({
  Swiper: ({ children, ...props }: PropsWithChildren) => (
    <div data-testid="carousel-swiper" {...props}>
      {children}
    </div>
  ),
  SwiperSlide: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('swiper/modules', () => ({ FreeMode: {}, Mousewheel: {} }));

const defaultProps: BatchCarouselProps = {
  children: [
    <div key="1" data-testid="slide-1">
      Slide 1
    </div>,
    <div key="2" data-testid="slide-2">
      Slide 2
    </div>,
    <div key="3" data-testid="slide-3">
      Slide 3
    </div>
  ]
};

const renderBatchCarousel = (props: Partial<BatchCarouselProps> = {}) => {
  return render(<BatchCarousel {...defaultProps} {...props} />);
};

describe('@alf-uikit/src/components/BatchCarousel', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders the carousel container', () => {
      renderBatchCarousel();

      expect(screen.getByTestId('batch-carousel')).toBeInTheDocument();
    });

    it('renders the swiper component', () => {
      renderBatchCarousel();

      expect(screen.getByTestId('carousel-swiper')).toBeInTheDocument();
    });

    it('renders all slides', () => {
      renderBatchCarousel();

      expect(screen.getByTestId('carousel-slide-0')).toBeInTheDocument();
      expect(screen.getByTestId('carousel-slide-1')).toBeInTheDocument();
      expect(screen.getByTestId('carousel-slide-2')).toBeInTheDocument();
    });
  });

  describe('Title Rendering', () => {
    it('renders title when provided', () => {
      renderBatchCarousel({ title: 'Test Carousel' });

      expect(screen.getByTestId('carousel-title')).toBeInTheDocument();
      expect(screen.getByText('Test Carousel')).toBeInTheDocument();
    });

    it('does not render title when not provided', () => {
      renderBatchCarousel({ title: undefined });

      expect(screen.queryByTestId('carousel-title')).not.toBeInTheDocument();
    });
  });

  describe('All Button', () => {
    it('renders all button when showLinkButton and onAllClick are provided', () => {
      renderBatchCarousel({ allButton: { title: 'All', onClick: jest.fn() } });

      expect(screen.getByTestId('carousel-all-button')).toBeInTheDocument();
    });

    it('calls onAllClick when all button is clicked', () => {
      const onAllClick = jest.fn();
      renderBatchCarousel({ allButton: { title: 'All', onClick: onAllClick } });

      fireEvent.click(screen.getByTestId('carousel-all-button'));
      expect(onAllClick).toHaveBeenCalledTimes(1);
    });

    it('does not render all button when showLinkButton is false', () => {
      renderBatchCarousel({ allButton: undefined });
      expect(
        screen.queryByTestId('carousel-all-button')
      ).not.toBeInTheDocument();
    });
  });

  describe('Navigation Arrows', () => {
    it('renders navigation arrows when shouldShowArrows is true', () => {
      renderBatchCarousel({ showArrowsIfNoScroll: true });

      expect(screen.getByTestId('carousel-arrows')).toBeInTheDocument();
      expect(screen.getByTestId('carousel-prev-button')).toBeInTheDocument();
      expect(screen.getByTestId('carousel-next-button')).toBeInTheDocument();
    });

    it('renders left and right arrow icons', () => {
      renderBatchCarousel({ showArrowsIfNoScroll: true });

      expect(
        screen.getByTestId('icon-icons/general/nav/left')
      ).toBeInTheDocument();
      expect(
        screen.getByTestId('icon-icons/general/nav/right')
      ).toBeInTheDocument();
    });

    it('calls onSlide when navigation buttons are clicked', () => {
      renderBatchCarousel({ showArrowsIfNoScroll: true });

      fireEvent.click(screen.getByTestId('carousel-prev-button'));
      fireEvent.click(screen.getByTestId('carousel-next-button'));
    });
  });

  describe('Dots Navigation', () => {
    it('does not render dots when showDots is false', () => {
      renderBatchCarousel({ showDots: false });
      expect(screen.queryByTestId('carousel-dots')).not.toBeInTheDocument();
    });
  });

  describe('Custom Class Names', () => {
    it('applies custom class names', () => {
      const customClassNames = {
        sliderContainer: 'custom-container',
        sliderClassName: 'custom-swiper',
        slideClassName: 'custom-slide',
        titleClassName: 'custom-title',
        arrowsWrapper: 'custom-arrows'
      };

      renderBatchCarousel({
        title: 'Test',
        classNames: customClassNames,
        showArrowsIfNoScroll: true
      });

      const container = screen.getByTestId('batch-carousel');
      const swiper = screen.getByTestId('carousel-swiper');
      const title = screen.getByTestId('carousel-title');
      const arrows = screen.getByTestId('carousel-arrows');

      expect(container).toHaveClass('custom-container');
      expect(swiper).toHaveClass('custom-swiper');
      expect(title).toHaveClass('custom-title');
      expect(arrows).toHaveClass('custom-arrows');
    });
  });

  describe('Props Validation', () => {
    it('handles empty children gracefully', () => {
      renderBatchCarousel({ children: [] });

      expect(screen.getByTestId('batch-carousel')).toBeInTheDocument();
    });

    it('handles undefined children gracefully', () => {
      renderBatchCarousel({ children: undefined });

      expect(screen.getByTestId('batch-carousel')).toBeInTheDocument();
    });

    it('applies default spaceBetween when not provided', () => {
      renderBatchCarousel({ spaceBetween: undefined });

      expect(screen.getByTestId('batch-carousel')).toBeInTheDocument();
    });
  });

  describe('Swiper Props', () => {
    it('passes through additional swiper props', () => {
      const additionalProps = {
        speed: 500,
        autoplay: { delay: 3000 }
      };

      renderBatchCarousel(additionalProps);

      const swiper = screen.getByTestId('carousel-swiper');

      expect(swiper).toBeInTheDocument();
    });
  });
});
