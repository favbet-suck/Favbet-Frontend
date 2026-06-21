import { useContext } from 'react';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { SelectField } from '../../common/SelectField';
import { usePaymentNetwork, usePaymentService } from '../../hooks';
import { useDepositLog } from '../../hooks/useDepositLog';
import { DepositContext } from '../Deposit/context';
import { DepositAddressField } from './components/DepositAddressField';
import { DepositBonusSelector } from './components/DepositBonusSelector';

import styles from './index.module.css';

export const DepositForm = () => {
  const { isDesktop } = useDeviceStore();
  const {
    currencyOptions,
    activeCurrencyValue,
    handleCurrencyChange,
    activeCurrencyCode
  } = usePaymentService();
  const { networkOptions, activeNetworkValue, handleNetworkChange } =
    usePaymentNetwork();

  const { isCurrenciesSelectOpen, setIsCurrenciesSelectOpen } =
    useContext(DepositContext);

  const { onBonusChange } = useDepositLog();

  return (
    <Box direction="column" gap="ms">
      <Box className={styles.inputsWrapper}>
        <SelectField
          label="web.deposits.dropdown.currency.label"
          value={activeCurrencyValue}
          isDesktop={isDesktop}
          hasDesktopSelect={true}
          options={currencyOptions}
          onChange={handleCurrencyChange}
          className={styles.currencySelect}
          classNames={{ inputContainerClassName: styles.inputWrapper }}
          isOpenExternal={isCurrenciesSelectOpen}
          setIsOpenExternal={setIsCurrenciesSelectOpen}
        />
        <SelectField
          label="web.deposits.dropdown.network.label"
          value={activeNetworkValue}
          isDesktop={isDesktop}
          options={networkOptions}
          onChange={handleNetworkChange}
          hasDesktopSelect={true}
          classNames={{ inputContainerClassName: styles.inputWrapper }}
        />
      </Box>
      <DepositAddressField />
      {activeCurrencyCode ? (
        <DepositBonusSelector
          selectedDepositCurrency={activeCurrencyCode}
          onChange={onBonusChange}
        />
      ) : null}
    </Box>
  );
};
