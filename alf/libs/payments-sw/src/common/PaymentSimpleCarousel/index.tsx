import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { AText, ATextBreedProps, Box, SwiperCarousel } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Slide } from './components/Slide';
import { usePaymentSimpleCarousel } from './hooks/usePaymentSimpleCarousel';
import { calculateSlideWidth } from './utils/calculateSlideWidth';

import styles from './index.module.css';

export const SPACE_BETWEEN = 8;
const SLIDE_WIDTH = 106;

type PaymentSimpleCarouselProps = {
  responsiveSlideWidth?: boolean;
  slideClassName?: string;
  inactive?: boolean;
  slideNameBreed?: ATextBreedProps;
};

export const PaymentSimpleCarousel = ({
  responsiveSlideWidth,
  slideClassName,
  inactive,
  slideNameBreed = 'B'
}: PaymentSimpleCarouselProps) => {
  const [wrapperWidth, setWrapperWidth] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);

  const wrapperRef = useRef<HTMLDivElement>(null);

  const { t } = useI18n();

  const {
    selectedSlide,
    slidesData,
    selectedPaymentOptionId,
    getSlideIcon,
    onSlideSelect
  } = usePaymentSimpleCarousel();

  const isCarouselReady = useMemo(
    () => Boolean(wrapperWidth && selectedSlide && slideWidth),
    [selectedSlide, slideWidth, wrapperWidth]
  );

  const setCarouselWrapperWidth = useCallback(() => {
    const element = wrapperRef.current;

    if (!element) {
      setWrapperWidth(SLIDE_WIDTH);
      return;
    }

    setWrapperWidth(element.getBoundingClientRect().width);
  }, []);

  useLayoutEffect(() => {
    const el = wrapperRef.current;

    if (!el) {
      return undefined;
    }

    setCarouselWrapperWidth();

    const observer = new ResizeObserver(setCarouselWrapperWidth);
    observer.observe(el);

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!responsiveSlideWidth) {
      setSlideWidth(SLIDE_WIDTH);
    }

    if (!wrapperWidth || !responsiveSlideWidth) {
      return;
    }

    const newSlideWidth = calculateSlideWidth(slidesData.length, wrapperWidth);

    setSlideWidth(newSlideWidth);
  }, [wrapperWidth, slidesData, responsiveSlideWidth]);

  return (
    <Box
      direction="column"
      data-role="payment-simple-carousel"
      ref={wrapperRef}
    >
      {isCarouselReady && (
        <>
          <Box>
            <AText>
              {t('web.balance.carrousel.paymentMethod')}
              &#160;
            </AText>
            <AText size="m" breed={slideNameBreed}>
              {selectedSlide?.name}
            </AText>
          </Box>
          <Box top="s">
            <SwiperCarousel // TODO: mb use native scroll (overflow-x: auto;)
              spaceBetween={SPACE_BETWEEN}
              slidesPerView="auto"
              className={styles.carousel}
              autoPlay={false}
              animationDuration={500}
              navigation={{ arrows: false }}
            >
              {slidesData.map(({ id, name = '' }, index) => {
                const icon = getSlideIcon(id || name);

                return (
                  <Slide
                    width={slideWidth}
                    onClick={() => onSlideSelect({ index })}
                    key={id || name}
                    id={id || name}
                    isSelected={id === selectedPaymentOptionId}
                    icon={icon}
                    inactive={inactive}
                    className={slideClassName}
                  />
                );
              })}
            </SwiperCarousel>
          </Box>
        </>
      )}
    </Box>
  );
};
