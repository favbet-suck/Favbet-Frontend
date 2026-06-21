import { forwardRef, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { NotSupportedMessage } from '../../../NotSupportedMessage';
import { MethodCard } from './components/MethodCard';
import { ShowMoreFiatCard } from './components/ShowMoreFiatCard';

import styles from './index.module.css';

const CRYPTO_METHODS = ['crypto', 'moonpay', 'banxa', 'alchemypay'];
const MAX_METHODS_COLLAPSED = 4;

export const FiatMethods = forwardRef(
  (
    {
      methods,
      setCurrency,
      setMethod,
      setIsPaymentSelected,
      method,
      type,
      isCrypto,
      setIsCrypto,
      defaultFiatCurrencyByCountry,
      setIsShowSuccessModal,
      isDesktop
    },
    ref
  ) => {
    const { t } = useI18n();
    const [showAllFiat, setShowAllFiat] = useState(true);

    useEffect(() => {
      if (!methods.length) {
        return;
      }

      if (
        (!isCrypto && CRYPTO_METHODS.includes(method || '')) ||
        !method ||
        // for cases when method is not in the formattedFiatMethods buy default currency
        (!isCrypto &&
          methods.every(({ type: methodType }) => methodType !== method))
      ) {
        setMethod(methods[0].type);
      }
    }, [method, isCrypto, methods]);

    const handleSetMethod = (methodType) => {
      setMethod(methodType);

      if (isCrypto) {
        setIsCrypto(false);
        setCurrency(defaultFiatCurrencyByCountry);
      }
      setIsShowSuccessModal(false);
      setIsPaymentSelected(true);
    };

    const hiddenMethods = methods.slice(MAX_METHODS_COLLAPSED - 1);
    const toggleVisible = methods.length > MAX_METHODS_COLLAPSED;

    const visibleMethods = methods.slice(
      0,
      toggleVisible ? MAX_METHODS_COLLAPSED - 1 : MAX_METHODS_COLLAPSED
    );

    return (
      <Box
        className={clsx(
          styles.wrapper,
          !methods.length && styles.notAvailableWrapper
        )}
        direction="column"
      >
        <AText
          size="xl"
          color="po_subheader_txt_color_1"
          breed="B"
          className={styles.title}
        >
          {t('web.paymentsPopup.methods.fiat.title')}
        </AText>
        {!methods.length ? (
          <NotSupportedMessage
            message={t('web.paymentsPopup.methods.fiat.notSupported')}
          />
        ) : (
          <Box className={styles.methodsWrapper}>
            {visibleMethods.map(
              ({ name: methodName, type: methodType, icon }) => (
                <MethodCard
                  key={`method-${methodName}`}
                  isActive={method === methodType && isDesktop}
                  setActiveMethod={() => handleSetMethod(methodType)}
                  name={methodName}
                  icon={icon}
                  type={type}
                  ref={ref}
                />
              )
            )}
            {toggleVisible && !showAllFiat && (
              <ShowMoreFiatCard
                title="showAll"
                icons={hiddenMethods.map((m) => m.icon)}
                onClick={() => setShowAllFiat(true)}
                isExpanded={false}
              />
            )}
            {toggleVisible &&
              hiddenMethods.map(({ name, type: methodType, icon }) => (
                <Box
                  key={name}
                  className={clsx(
                    showAllFiat ? styles.expandedItem : styles.collapsedItem
                  )}
                >
                  <MethodCard
                    isActive={method === methodType && isDesktop}
                    setActiveMethod={() => handleSetMethod(methodType)}
                    name={name}
                    icon={icon}
                    type={type}
                    ref={ref}
                  />
                </Box>
              ))}
            {toggleVisible && showAllFiat && (
              <ShowMoreFiatCard
                title="showLess"
                icons={hiddenMethods.map((m) => m.icon)}
                onClick={() => setShowAllFiat(false)}
                isExpanded={true}
              />
            )}
          </Box>
        )}
      </Box>
    );
  }
);
