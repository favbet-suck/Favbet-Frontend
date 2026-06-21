import { memo, useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Iframe } from '@alf/uikit';
import { useConvertationConfig } from '@namespace/bonuses';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { CURRENCY_TYPE } from '@namespace/payments-sw';
import { PAYMENT_SERVICES } from '../../../../libs/payments/constants';
import { BuyCrypto } from '../../../../libs/payments/popupComponents/BuyCrypto';
import { BuyFiat } from '../../../../libs/payments/popupComponents/BuyFiat';
import { Deposit } from '../../../../libs/payments/popupComponents/Deposit';
import { SellCrypto } from '../../../../libs/payments/popupComponents/SellCrypto';
import { Withdraw } from '../../../../libs/payments/popupComponents/Withdraw';
import { WithdrawFiat } from '../../../../libs/payments/popupComponents/WithdrawFiat';
import { ChangeMethod } from './components/ChangeMethod';
import { VerificationWrapper } from './components/VerificationWrapper';

import styles from './index.module.css';

const VALID_PAYMENT_METHODS = [
  'crypto',
  'moonpay',
  'banxa',
  'alchemypay',
  'fiat'
];

const PROVIDERS = ['moonpay', 'banxa', 'alchemypay'];

const makeMap = (specific, providerComponent) => ({
  ...specific,
  ...Object.fromEntries(PROVIDERS.map((k) => [k, providerComponent]))
});

const METHODS_MAP = {
  deposit: makeMap({ crypto: Deposit, fiat: BuyFiat }, BuyCrypto),
  withdraw: makeMap({ crypto: Withdraw, fiat: WithdrawFiat }, SellCrypto)
};

const getValidPaymentMethod = (chosenMethod) =>
  VALID_PAYMENT_METHODS.includes(chosenMethod)
    ? chosenMethod
    : CURRENCY_TYPE.FIAT;

export const getPaymentComponent = (action, method) => {
  const map = METHODS_MAP[action] || METHODS_MAP.deposit;
  const valid = getValidPaymentMethod(method);
  return map[valid] || map.crypto;
};

const SecondSectionComponent = ({
  type,
  currency,
  method,
  setMethod,
  isPaymentSelected,
  isCrypto,
  redirectUrl,
  setRedirectUrl,
  handleBackWithPrevent,
  handleBack,
  onClose,
  isShowSuccessModal,
  setIsShowSuccessModal
}) => {
  const { t } = useI18n();

  const { isDesktop } = useDeviceStore();

  const [verificationTitle, setVerificationTitle] = useState(null);

  const convertationConfig = useConvertationConfig();
  const { rates } = convertationConfig || {};

  const eventHandler = useCallback(
    (event) => {
      if (event.data === 'closeIframe') {
        handleBack();
        console.log('Payment iframe closed');
      }
    },
    [handleBack]
  );

  const MethodComponent = METHODS_MAP[type]?.[getValidPaymentMethod(method)];

  useEffect(() => {
    window.addEventListener('message', eventHandler);

    return () => {
      window.removeEventListener('message', eventHandler);
    };
  }, [eventHandler]);

  if (
    !MethodComponent ||
    (!isDesktop && !isPaymentSelected) ||
    !method ||
    !currency
  ) {
    return null;
  }

  const normalizedCurrency = PAYMENT_SERVICES[currency] || currency;

  return (
    <Box direction="column" className={styles.bannerWrapper}>
      <Box direction="column" className={styles.banner}>
        <Box align="center" className={styles.headerWrapper}>
          <Box
            onClick={handleBackWithPrevent}
            align="center"
            className={clsx(
              styles.backButtonWrapper,
              redirectUrl && styles.backButtonCursor
            )}
          >
            {(isPaymentSelected || redirectUrl || isShowSuccessModal) && (
              <Box className={styles.headerIconWrapper}>
                <Icon
                  name="icons/general/nav/left"
                  size="s"
                  color="btn_primary_txt_color_2"
                />
              </Box>
            )}
            <AText
              color="po_subheader_txt_color_1"
              className={styles.headerText}
              breed="B"
            >
              {verificationTitle ||
                t(
                  `web.paymentsPopup.header.${
                    isCrypto
                      ? `crypto${PROVIDERS.includes(method) ? `.${method}` : ''}`
                      : `fiat.${method}`
                  }.${type}`,
                  [normalizedCurrency]
                )}
            </AText>
          </Box>
          <Box className={styles.closeButton} onClick={onClose}>
            <Icon
              name="icons/general/action/close"
              size="s"
              color="btn_primary_txt_color_2"
            />
          </Box>
        </Box>
        <VerificationWrapper
          setTitle={setVerificationTitle}
          type={type}
          isDesktop={isDesktop}
        >
          {redirectUrl ? (
            <Iframe src={redirectUrl} className={styles.iframe} />
          ) : (
            <Box direction="column" className={styles.methodWrapper}>
              {(isPaymentSelected || redirectUrl) && !isDesktop && (
                <ChangeMethod
                  icon={method}
                  type={type}
                  method={method}
                  currency={normalizedCurrency}
                  isCrypto={isCrypto}
                  handleChangeMethod={handleBack}
                />
              )}
              <MethodComponent
                key={`${type}-${isShowSuccessModal}`}
                method={method}
                ratesByEUR={rates}
                currency={normalizedCurrency}
                setRedirectUrl={setRedirectUrl}
                setMethod={setMethod}
                isShowSuccessModal={isShowSuccessModal}
                setIsShowSuccessModal={setIsShowSuccessModal}
                isDesktop={isDesktop}
              />
            </Box>
          )}
        </VerificationWrapper>
      </Box>
    </Box>
  );
};

export const SecondSection = memo(SecondSectionComponent);
