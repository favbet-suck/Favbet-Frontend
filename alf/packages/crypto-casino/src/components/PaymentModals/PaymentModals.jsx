import { useRef, useState } from 'react';
import { Box } from '@alf/uikit';
import { useLoadConvertationConfig } from '@namespace/bonuses/src/hooks/useLoadConvertationConfig';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useAuthorizationModal } from '@namespace/page-in-modal';
import { PAYMENT_TYPES } from '@namespace/payments-sw';
import { useBettingCurrency } from '@namespace/user/src/store';
import {
  useDefaultFiatCurrency,
  useGetAnyTypeCurrencyValue,
  useIsFiatCurrency,
  useIsFiatMethodsAllowed
} from '../../libs/payments/hooks';
import { useFiatCurrenciesConfig } from '../../libs/payments/hooks/useFiatCurrenciesConfig';
import { useFormattedFiatMethods } from '../../libs/payments/hooks/useFormattedFiatMethods';
import { CloseBonusConfirmationPopup } from './components/CloseBonusConfirmationPopup';
import { CloseConfirmationPopup } from './components/CloseConfirmationPopup';
import { FirstSection } from './components/FirstSection';
import { SecondSection } from './components/SecondSection';
import { useInitializePaymentState } from './hooks/useInitializePaymentState';
import { usePaymentModalsRestrictions } from './hooks/usePaymentModalsRestrictions';
import { usePaymentType } from './hooks/usePaymentType';
import { usePreventLeavingModals } from './hooks/usePreventLeavingModals';

import styles from './index.module.css';

export const PaymentModals = () => {
  const { type, handleTypeChange } = usePaymentType();
  const actualType =
    type === PAYMENT_TYPES.DEPOSIT
      ? PAYMENT_TYPES.DEPOSIT_FIAT
      : PAYMENT_TYPES.WITHDRAW_FIAT;
  const { isAllPaymentMethodsEmpty = true } =
    useIsFiatMethodsAllowed(actualType);
  const defaultFiatCurrencyByCountry = useDefaultFiatCurrency(actualType);
  const [chosenCurrency, setChosenCurrency] = useState(null);
  const [isCrypto, setIsCrypto] = useState(false);
  const [chosenMethod, setChosenMethod] = useState(null);
  const [redirectUrl, setRedirectUrl] = useState(null);
  const [isShowSuccessModal, setIsShowSuccessModal] = useState(false);
  const [isPaymentSelected, setIsPaymentSelected] = useState(false);
  const { close: closeModal } = useAuthorizationModal(false);
  const containerRef = useRef(null);
  const { isRestricted } = usePaymentModalsRestrictions();
  const bettingCurrency = useBettingCurrency();
  const getAnyTypeCurrencyValue = useGetAnyTypeCurrencyValue();
  const isFiatCurrency = useIsFiatCurrency();

  useLoadConvertationConfig();

  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  const {
    limits: { paymentMethods },
    allUniquePaymentMethods,
    isPaymentServicesLoaded
  } = useFiatCurrenciesConfig(actualType, chosenCurrency);

  const formattedFiatMethods = useFormattedFiatMethods(
    isCrypto ? allUniquePaymentMethods : paymentMethods,
    actualType
  );

  const {
    isCloseConfirmationOpen,
    isCloseBonusPopupOpen,
    toggleCloseConfirmation,
    toggleCloseBonusPopup,
    handleBackWithPrevent,
    handleBack,
    handleClose,
    onClosePayment,
    onReturnToDeposit
  } = usePreventLeavingModals({
    redirectUrl,
    setIsPaymentSelected,
    setIsShowSuccessModal,
    setRedirectUrl,
    closeDepositModal: closeModal
  });

  useInitializePaymentState({
    defaultFiatCurrencyByCountry,
    isAllPaymentMethodsEmpty,
    bettingCurrency,
    type,
    chosenCurrency,
    isDesktop,
    getAnyTypeCurrencyValue,
    isFiatCurrency,
    setChosenCurrency,
    setIsCrypto,
    setChosenMethod,
    setIsPaymentSelected,
    fiatMethods: formattedFiatMethods,
    isPaymentServicesLoaded
  });

  if (isRestricted) {
    return null;
  }

  return (
    <Box className={styles.wrapper} ref={containerRef}>
      <FirstSection
        type={type}
        isCrypto={isCrypto}
        setIsCrypto={setIsCrypto}
        currency={chosenCurrency}
        setCurrency={setChosenCurrency}
        setType={handleTypeChange}
        setMethod={setChosenMethod}
        method={chosenMethod}
        redirectUrl={redirectUrl}
        isPaymentSelected={isPaymentSelected}
        setIsPaymentSelected={setIsPaymentSelected}
        defaultFiatCurrencyByCountry={defaultFiatCurrencyByCountry}
        onClose={handleClose}
        setIsShowSuccessModal={setIsShowSuccessModal}
        fiatMethods={formattedFiatMethods}
        isAllPaymentMethodsEmpty={isAllPaymentMethodsEmpty}
      />
      <SecondSection
        type={type}
        isCrypto={isCrypto}
        currency={chosenCurrency}
        method={chosenMethod}
        setMethod={setChosenMethod}
        setRedirectUrl={setRedirectUrl}
        redirectUrl={redirectUrl}
        isPaymentSelected={isPaymentSelected}
        onClose={handleClose}
        isShowSuccessModal={isShowSuccessModal}
        setIsShowSuccessModal={setIsShowSuccessModal}
        handleBack={handleBack}
        handleBackWithPrevent={handleBackWithPrevent}
      />
      {isCloseConfirmationOpen && (
        <CloseConfirmationPopup
          t={t}
          onCloseConfirmation={toggleCloseConfirmation}
          onClosePayment={handleBack}
          hideCloseIcon={isDesktop}
        />
      )}
      {isCloseBonusPopupOpen && (
        <CloseBonusConfirmationPopup
          t={t}
          onCloseConfirmation={toggleCloseBonusPopup}
          onClosePayment={onClosePayment}
          onAccept={onReturnToDeposit}
        />
      )}
    </Box>
  );
};
