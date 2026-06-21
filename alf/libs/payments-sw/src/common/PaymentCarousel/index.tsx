import { FC, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import clsx from 'clsx';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { useColorScheme, useThemeComponents } from '@namespace/themes';
import {
  useApplePay,
  usePaymentMode,
  usePaymentOptionsCarousel
} from '../../hooks';
import { paymentsActions, STORE_PROPS, usePaymentsStore } from '../../store';
import { PaymentOptionSlide } from '../../types/paymentService';
import { filterCarouselSlides } from '../../utils/filterCarouselSlides';
import { CarouselPaymentMethodsIcon } from './CarouselPaymentMethodsIcon';
import { PaymentMethodSlide as DefaultPaymentMethodSlide } from './PaymentMethodSlide';

import styles from './index.module.css';

const { CLEAR_USER_TOKENS } = paymentsActions;

type CarouselArrowConfig = {
  name: string;
  leftClass: string;
  rightClass: string;
};

type CarouselWrapper = {
  width?: {
    mobileStyles: { [key: string]: unknown };
    desktopStyles: { [key: string]: unknown };
  };
};

interface PaymentCarouselProps {
  className?: string;
  sliderContainerClassName?: string;
  carouselWrapper?: CarouselWrapper;
  extraConfig?: { [key: string]: unknown };
  inactive?: boolean;
}

const { APPLE_PAY_SCRIPT_INJECTION_STATUS } = STORE_PROPS;

export const PaymentCarousel: FC<PaymentCarouselProps> = ({
  className = '',
  sliderContainerClassName = '',
  carouselWrapper,
  extraConfig = {},
  inactive = false
}) => {
  const { isDesktop } = useDeviceStore();
  const [visiblePanels, setVisiblePanels] = useState(0);
  const { isPaymentMethodMode } = usePaymentMode();

  const { paymentOptions, selectedPaymentOptionId, onSelect } =
    usePaymentOptionsCarousel();

  const { PaymentMethodSlide = DefaultPaymentMethodSlide } =
    useThemeComponents();

  const applePayScriptInjectionStatus = usePaymentsStore(
    APPLE_PAY_SCRIPT_INJECTION_STATUS
  );

  const {
    isApplePayAvailableViaExternalScript,
    isApplePayAvailableViaNativeAPI
  } = useApplePay();

  const methodsSlidesFilter = filterCarouselSlides({
    paymentOptions,
    applePayScriptInjectionStatus,
    isApplePayAvailableViaExternalScript,
    isApplePayAvailableViaNativeAPI
  });

  const handleCarouselSlideSelect = ({ index }: { index: number }) => {
    const slideId = methodsSlidesFilter[index].id;
    if (slideId) {
      onSelect(slideId);
      CLEAR_USER_TOKENS();
    }
  };
  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();

  const selectedSlide = methodsSlidesFilter.find(
    ({ id }) => id === selectedPaymentOptionId
  );
  const { id: selectedMethodId } = selectedSlide || {};
  const [firstSlide = {} as PaymentOptionSlide] = methodsSlidesFilter;
  const { id: firstSlideServiceId } = firstSlide;

  const [searchParams, setSearchParams] = useSearchParams();
  const urlServiceId = searchParams.get('serviceId');
  const redirectServiceId = isPaymentMethodMode
    ? urlServiceId
    : Number(urlServiceId);

  useEffect(() => {
    const existingId = methodsSlidesFilter?.some(
      ({ id }) => id === redirectServiceId
    );

    if (
      redirectServiceId &&
      existingId &&
      selectedPaymentOptionId !== redirectServiceId
    ) {
      onSelect(redirectServiceId);
    }

    if (selectedMethodId === redirectServiceId) {
      searchParams.delete('serviceId');
      setSearchParams(searchParams, { replace: true });
    }
  }, [
    redirectServiceId,
    methodsSlidesFilter,
    onSelect,
    selectedPaymentOptionId
  ]);

  useEffect(() => {
    if (
      !selectedMethodId &&
      methodsSlidesFilter.length &&
      firstSlideServiceId
    ) {
      onSelect(firstSlideServiceId);
    }
  }, [firstSlideServiceId, onSelect, selectedMethodId, methodsSlidesFilter]);

  const methodsSlides = methodsSlidesFilter.map(
    ({ id, icon, iconDark, name }, index) => {
      return (
        <PaymentMethodSlide
          isSelected={id === selectedPaymentOptionId}
          serviceId={id}
          gap="8px"
          paymentsLength={methodsSlidesFilter?.length}
          icon={selectedColorMode === COLOR_SCHEME_DARK ? iconDark : icon || ''}
          name={name}
          key={id}
          onClick={() => handleCarouselSlideSelect({ index })}
        >
          <CarouselPaymentMethodsIcon inactive={inactive} />
        </PaymentMethodSlide>
      );
    }
  );

  const isScrollable =
    Boolean(visiblePanels) && methodsSlides.length > visiblePanels;

  return (
    <Box
      className={clsx([
        styles.carouselWrapper,
        className,
        isDesktop && isScrollable && styles.arrowMargin
      ])}
    >
      <SwiperCarousel
        className={clsx([styles.sliderContainer, sliderContainerClassName])}
        style={
          isDesktop
            ? carouselWrapper?.width?.desktopStyles
            : carouselWrapper?.width?.mobileStyles
        }
        navigation={{
          arrows: isScrollable
        }}
        autoPlay={false}
        spaceBetween={8}
        animationDuration={500}
        setVisiblePanels={setVisiblePanels}
        arrow={
          isDesktop
            ? {
                name: 'icons/general/nav/back',
                leftClass: `${styles.sliderArrow} ${styles.sliderArrowLeft}`,
                rightClass: `${styles.sliderArrow} ${styles.sliderArrowRight}`
              }
            : ({} as CarouselArrowConfig)
        }
        slidesPerView="auto"
        {...extraConfig}
      >
        {methodsSlides}
      </SwiperCarousel>
    </Box>
  );
};
