import { useContext } from 'react';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  findMoreCurrenciesSelected,
  sliceMoreCurrenciesData
} from '../../utils';
import { DepositContext } from '../Deposit/context';
import { MobileTabs } from './components/MobileTabs';
import { MoreSlide } from './components/MoreSlide';
import { Slide } from './components/Slide';
import { usePaymentCarousel } from './hooks/usePaymentCarousel';

export const PaymentCarousel = () => {
  const { isMobile } = useDeviceStore();
  const { isCurrenciesSelectOpen, setIsCurrenciesSelectOpen } =
    useContext(DepositContext);

  const { selectedSlide, slidesData, selectedPaymentMethodId, onSlideSelect } =
    usePaymentCarousel();

  const mainSlides = slidesData.slice(0, 6);
  const moreData = sliceMoreCurrenciesData(slidesData, 6);
  const moreSelected = findMoreCurrenciesSelected(
    moreData,
    selectedPaymentMethodId
  );

  const onClickMore = () => {
    setIsCurrenciesSelectOpen(!isCurrenciesSelectOpen);
  };

  if (!selectedSlide) {
    return null;
  }

  return (
    <Box direction="column" data-testid="payment-carousel">
      <Box top="s">
        {!isMobile ? (
          <SwiperCarousel
            style={{ height: 'auto' }}
            navigation={{ arrows: false }}
            autoPlay={false}
            animationDuration={500}
            slidesPerView="auto"
          >
            <>
              {mainSlides.map(({ serviceId, icon, name }, index) => (
                <Slide
                  key={serviceId}
                  serviceId={serviceId}
                  isSelected={serviceId === selectedPaymentMethodId}
                  icon={icon}
                  name={name}
                  onClick={() => onSlideSelect({ index })}
                />
              ))}
              {moreData.length > 0 ? (
                <MoreSlide
                  isSelected={moreSelected}
                  data={moreData}
                  onClick={onClickMore}
                />
              ) : null}
            </>
          </SwiperCarousel>
        ) : (
          <MobileTabs
            data={slidesData}
            onSelect={onSlideSelect}
            onClickMore={onClickMore}
            selectedTab={selectedSlide}
            selectedMethod={selectedPaymentMethodId}
          />
        )}
      </Box>
    </Box>
  );
};
