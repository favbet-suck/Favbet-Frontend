import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useGetCountryId } from '@namespace/user/src/hooks/useGetCountryId';
import { useUserStore } from '@namespace/user/src/store';
import { SelectField } from '../../common/SelectField';
import { usePaymentNetwork, usePaymentService } from '../../hooks';
import { useDepositBonusSelection } from '../../hooks/useDepositBonusSelection';
import { useDepositLog } from '../../hooks/useDepositLog';
import { useDepositViewedLog } from '../../hooks/useDepositViewedLog';
import { DepositAddressField } from './components/DepositAddressField';
import { DepositBonusSelector } from './components/DepositBonusSelector';

import styles from './index.module.css';

export const DepositForm = () => {
  const { isDesktop } = useDeviceStore();
  const { activeCurrencyCode } = usePaymentService();
  const { networkOptions, activeNetworkValue, handleNetworkChange } =
    usePaymentNetwork();

  const countOfSuccessfulDeposits = useUserStore('countOfSuccessfulDeposits');
  const country = useGetCountryId();

  const { onBonusChange } = useDepositLog();

  useDepositViewedLog({
    method: 'crypto',
    paymentType: 'crypto',
    defaultAmount: 0,
    currency: activeCurrencyCode,
    countOfSuccessfulDeposits,
    country
  });

  const { handleSelectBonusSystemBonus, ...rest } =
    useDepositBonusSelection(activeCurrencyCode);

  const handleBonusChange = ({ bonusId, type }) => {
    handleSelectBonusSystemBonus({ bonusId, type });
    onBonusChange(bonusId);
  };

  return (
    <Box direction="column" gap="ms">
      <Box className={styles.inputsWrapper}>
        <SelectField
          label="web.deposits.dropdown.network.label"
          value={activeNetworkValue}
          isDesktop={isDesktop}
          options={networkOptions}
          onChange={handleNetworkChange}
          hasDesktopSelect={true}
          size="m"
          classNames={{ inputContainerClassName: styles.inputWrapper }}
          additionSelectStyles={{
            triggerContentClass: styles.selectTrigger
          }}
        />
      </Box>
      <DepositAddressField />
      {activeCurrencyCode ? (
        <DepositBonusSelector
          selectedDepositCurrency={activeCurrencyCode}
          onChange={handleBonusChange}
          {...rest}
        />
      ) : null}
    </Box>
  );
};
