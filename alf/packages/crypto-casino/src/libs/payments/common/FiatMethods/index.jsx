// import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { AText, Box } from '@alf/uikit';
// import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_METHODS_DEFAULT_TYPE } from '../../constants';
import { useFormattedFiatMethods, usePaymentMethodHandler } from '../../hooks';
import { MethodCard } from './components/MethodCard';

import styles from './index.module.css';

// temporary disabled toggle button
export const FiatMethods = ({ methodType, paymentMethods }) => {
  const { t } = useI18n();
  // const { isMobile } = useDeviceStore();
  // const [showAllMethods, setShowAllMethods] = useState(false);
  const { setValue, watch } = useFormContext();

  const selectedPaymentMethod = watch('paymentMethod');

  // const MAX_METHODS_TO_SHOW = isMobile ? 4 : 6;

  const formattedPaymentMethods = useFormattedFiatMethods(paymentMethods);
  const { handlePaymentMethodChange } = usePaymentMethodHandler({
    paymentMethods,
    paymentMethod: selectedPaymentMethod,
    setValue,
    defaultPaymentMethod: PAYMENT_METHODS_DEFAULT_TYPE
  });

  // const handleShowMore = () => {
  //   setShowAllMethods(!showAllMethods);
  // };

  // const displayMethods = showAllMethods
  //   ? formattedPaymentMethods
  //   : formattedPaymentMethods.slice(0, MAX_METHODS_TO_SHOW);

  // const shouldShowToggleButton =
  //   formattedPaymentMethods.length > MAX_METHODS_TO_SHOW;

  return (
    <Box direction="column" gap="s">
      <AText size="m" color="input_label_txt">
        {t(`web.deposit.iq.${methodType}.methods`)}
      </AText>
      {formattedPaymentMethods.length > 0 ? (
        <Box className={styles.methodsWrapper}>
          {formattedPaymentMethods.map(({ name: methodName, type, icon }) => {
            return (
              <MethodCard
                key={`method-${type}`}
                isActive={selectedPaymentMethod === type}
                setActiveMethod={() => handlePaymentMethodChange(type)}
                name={methodName}
                icon={icon}
                type={type}
              />
            );
          })}
        </Box>
      ) : (
        <Box
          justify="center"
          align="center"
          className={styles.emptyStateWrapper}
        >
          <AText size="m" color="input_label_txt">
            {t('web.payadmit.paymentsmethods.empty')}
          </AText>
        </Box>
      )}
      {/* {shouldShowToggleButton && (
        <Button
          intent="quaternary"
          actionType="color3"
          size="m"
          onClick={handleShowMore}
        >
          {t(
            `web.payadmit.paymentsmethods.${showAllMethods ? 'showless' : 'showmore'}`
          )}
        </Button>
      )} */}
    </Box>
  );
};
