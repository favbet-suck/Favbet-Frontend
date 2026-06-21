import { useCallback, useEffect, useMemo } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { useHistory } from '@namespace/router';
import { useColorScheme } from '@namespace/themes';
import { PAYMENT_TYPES } from '../../../../constants';
import {
  useApplePay,
  usePaymentCarouselNavigationLinks,
  usePaymentOptionsCarousel
} from '../../../../hooks';
import {
  paymentsActions,
  STORE_PROPS,
  usePaymentsStore
} from '../../../../store';
import { PaymentOptionSlide } from '../../../../types/paymentService';
import { filterCarouselSlides } from '../../../../utils/filterCarouselSlides';

const { CLEAR_USER_TOKENS } = paymentsActions;
const { ACTIVE_PAYMENT_TYPE, APPLE_PAY_SCRIPT_INJECTION_STATUS } = STORE_PROPS;

export const usePaymentSimpleCarousel = () => {
  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();
  const logAmplitude = useLogAmplitude();
  const { activePaymentType, applePayScriptInjectionStatus } = usePaymentsStore(
    [ACTIVE_PAYMENT_TYPE, APPLE_PAY_SCRIPT_INJECTION_STATUS]
  );
  const isDeposit = PAYMENT_TYPES.DEPOSIT === activePaymentType;

  const {
    isApplePayAvailableViaExternalScript,
    isApplePayAvailableViaNativeAPI
  } = useApplePay();

  const { paymentOptions, selectedPaymentOptionId, onSelect } =
    usePaymentOptionsCarousel();
  const { push } = useHistory();
  const navigationSlides = usePaymentCarouselNavigationLinks();

  const slidesData = useMemo(() => {
    const carouselData = [...paymentOptions, ...navigationSlides];
    return (
      filterCarouselSlides({
        paymentOptions: carouselData,
        applePayScriptInjectionStatus,
        isApplePayAvailableViaExternalScript,
        isApplePayAvailableViaNativeAPI
      }) ?? []
    );
  }, [
    paymentOptions,
    navigationSlides,
    applePayScriptInjectionStatus,
    isApplePayAvailableViaExternalScript,
    isApplePayAvailableViaNativeAPI
  ]);

  const selectedSlide = useMemo(
    () => slidesData?.find(({ id }) => id === selectedPaymentOptionId),
    [slidesData, selectedPaymentOptionId]
  );

  const onSlideSelect = useCallback(
    ({ index }: { index: number }) => {
      const { id } = slidesData[index];
      if (id === selectedPaymentOptionId) {
        return null;
      }
      if (id) {
        onSelect(id);
        return CLEAR_USER_TOKENS();
      }
      logAmplitude({
        actionName: isDeposit
          ? LOG_ACTIONS.DEPOSIT_PAYMENT_METHOD_SELECT
          : LOG_ACTIONS.WITHDRAW_PAYMENT_METHOD_SELECT
      });
      return push(slidesData[index].link);
    },
    [
      slidesData,
      selectedPaymentOptionId,
      logAmplitude,
      isDeposit,
      push,
      onSelect
    ]
  );

  const getSlideIcon = useCallback(
    (key: number | string) => {
      const slide = slidesData?.find((item) => {
        return (
          item.id === key || (item.name === key && typeof key !== 'number')
        );
      });

      const { carousel, icon: defaultCarouselIcon } =
        slide as PaymentOptionSlide;
      const icon = carousel?.icon || defaultCarouselIcon || '';
      const iconDark = carousel?.iconDark || icon;

      return selectedColorMode === COLOR_SCHEME_DARK ? iconDark : icon;
    },
    [selectedColorMode, slidesData]
  );

  useEffect(() => {
    if (!selectedSlide?.id && slidesData?.length && slidesData[0]?.id) {
      onSelect(slidesData[0]?.id);
    }
  }, [selectedSlide, selectedPaymentOptionId, slidesData, onSelect]);

  return {
    slidesData,
    selectedSlide,
    selectedPaymentOptionId,
    getSlideIcon,
    onSlideSelect
  };
};
