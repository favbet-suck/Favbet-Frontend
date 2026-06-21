import { useCallback, useState } from 'react';
import { useUrlParamManager, useURLParams } from '@namespace/router';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { PAYMENT_TYPES_TABS } from '../constants';
import { useShowDepositBanner } from './useShowDepositBanner';

const { DECREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS } = userActions;

export const usePreventLeavingModals = ({
  redirectUrl,
  setIsPaymentSelected,
  setIsShowSuccessModal,
  setRedirectUrl,
  closeDepositModal
}) => {
  const { countOfSuccessfulDeposits = 0 } = useUserStore([
    'countOfSuccessfulDeposits'
  ]);
  const showBanner = useShowDepositBanner(Boolean(redirectUrl));
  const { setParam } = useUrlParamManager();
  const { tab } = useURLParams();

  const [isCloseConfirmationOpen, setIsCloseConfirmationOpen] = useState(false);
  const [isCloseBonusPopupOpen, setIsCloseBonusPopupOpen] = useState(false);
  const [isBackAction, setIsBackAction] = useState(false);

  const countOfSuccessfulDepositsPositive = countOfSuccessfulDeposits > 0;

  const toggleCloseConfirmation = () => {
    if (isBackAction) {
      setIsBackAction(false);
    }

    setIsCloseConfirmationOpen((prev) => !prev);
  };

  const toggleCloseBonusPopup = () => {
    setIsCloseBonusPopupOpen((prev) => !prev);
  };

  const handleClose = useCallback(() => {
    console.log('GLOBAL CLOSE IN');
    if (showBanner) {
      console.log('CLOSE SHOW BANNER', showBanner);
      toggleCloseBonusPopup();

      return;
    }

    if (redirectUrl) {
      console.log('CLOSE REDIRECT_URL', redirectUrl);
      toggleCloseConfirmation();

      return;
    }

    console.log('GLOBAL CLOSE OUT');
    closeDepositModal();
  }, [redirectUrl, closeDepositModal, showBanner]);

  const onClosePayment = () => {
    if (countOfSuccessfulDepositsPositive) {
      DECREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS();
    }
    console.log('CLOSE PAYMENT');
    closeDepositModal();
  };

  const onReturnToDeposit = () => {
    if (tab === PAYMENT_TYPES_TABS.WITHDRAW) {
      setParam('tab', PAYMENT_TYPES_TABS.DEPOSIT);
    }

    toggleCloseBonusPopup();
  };

  const handleBack = useCallback(() => {
    if (isBackAction) {
      setIsBackAction(false);
    }

    if (redirectUrl) {
      if (isCloseConfirmationOpen) {
        toggleCloseConfirmation();
      }

      if (countOfSuccessfulDepositsPositive) {
        DECREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS();
      }
      return setRedirectUrl(null);
    }

    setIsShowSuccessModal(false);
    return setIsPaymentSelected(false);
  }, [
    isBackAction,
    redirectUrl,
    setIsShowSuccessModal,
    setIsPaymentSelected,
    isCloseConfirmationOpen,
    DECREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS,
    setRedirectUrl,
    countOfSuccessfulDepositsPositive
  ]);

  const handleBackWithPrevent = () => {
    if (redirectUrl) {
      setIsBackAction(true);
      toggleCloseConfirmation();

      return;
    }

    handleBack();
  };

  return {
    isCloseConfirmationOpen,
    isCloseBonusPopupOpen,
    toggleCloseConfirmation,
    toggleCloseBonusPopup,
    handleBackWithPrevent,
    handleBack,
    handleClose,
    onClosePayment,
    onReturnToDeposit
  };
};
