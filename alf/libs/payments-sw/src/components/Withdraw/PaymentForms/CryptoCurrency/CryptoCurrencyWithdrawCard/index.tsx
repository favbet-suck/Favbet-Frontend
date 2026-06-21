import { ReactElement, useMemo } from 'react';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import { useTokens } from '../../../../../hooks';
import { WithdrawPaymentFormProps } from '../../../../../types/withdraw';
import { Currency } from '../types';
import { CryptoCurrencyForm } from './CryptoCurrencyForm';
import CryptoCurrencyInfo from './CryptoCurrencyInfo';
import { CryptoCurrencyTokenForm } from './CryptoCurrencyTokenForm';

import styles from './index.module.css';

type CryptoCurrencyLimits = {
  min: number;
  max: number;
  tagRequired: boolean;
};

type CryptoCurrencyWithdrawCardProps = WithdrawPaymentFormProps & {
  currency: string;
  handleExpand: () => void;
  active: boolean;
  limits?: CryptoCurrencyLimits;
  fiatCurrency: string;
  onAddToken: ReturnType<typeof useTokens>['onAddToken'];
  isTokenFlow: boolean;
};

export const CryptoCurrencyWithdrawCard = ({
  currency,
  handleExpand,
  active,
  onWithdraw,
  limits = { min: 0, max: 0, tagRequired: false },
  fiatCurrency,
  onAddToken,
  isTokenFlow,
  ...props
}: CryptoCurrencyWithdrawCardProps): ReactElement => {
  const { isDesktop } = useDeviceStore();
  const { min: minWithdraw, max: maxWithdraw, tagRequired } = limits;

  const currencyInfo: Currency = useMemo(
    () => ({
      symbol: currency,
      fiatCurrency,
      minWithdraw: +minWithdraw?.toFixed(3),
      maxWithdraw: +maxWithdraw?.toFixed(3),
      tagRequired
    }),
    [currency, fiatCurrency, minWithdraw, maxWithdraw, tagRequired]
  );

  return (
    <Box direction="column" className={styles.cardWrapper}>
      <CryptoCurrencyInfo
        currency={currencyInfo}
        active={active}
        onClick={handleExpand}
        className={styles.walletInfo}
      />
      {active &&
        (isTokenFlow ? (
          <CryptoCurrencyTokenForm
            currency={currencyInfo}
            onWithdraw={onWithdraw}
            onAddToken={onAddToken}
            {...props}
          />
        ) : (
          <CryptoCurrencyForm
            currency={currencyInfo}
            onWithdraw={onWithdraw}
            {...props}
          />
        ))}
      {!isDesktop && (
        <Box align="center" justify="center" padding="xs">
          <Icon
            name={`icons/general/nav/${active ? 'arrow-up' : 'arrow-down'}`}
            color="po_txt_color_1"
            size="s"
            onClick={handleExpand}
          />
        </Box>
      )}
    </Box>
  );
};
