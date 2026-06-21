import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { HEADER_COLOR_SCHEME } from '../../../../constants';

import styles from './index.module.css';

type AmountComponentProps = {
  amount: string;
  className: string;
  convertedAmountColor: string;
  noFormattedAmount: number;
};

const AmountComponent = ({
  amount,
  className,
  convertedAmountColor,
  noFormattedAmount
}: AmountComponentProps) => {
  const { isDesktop } = useDeviceStore();

  return (
    <Amount
      amount={amount}
      noFormattedAmount={noFormattedAmount}
      currentAmountColor={isDesktop ? 'header_txt_1' : 'header_balance_txt'}
      currentAmountBreed="B"
      currentCurrencyBreed="B"
      convertedAmountBreed="B"
      convertedCurrencyBreed="B"
      convertedAmountColor={convertedAmountColor}
      className={className}
      disabledSeparator={true}
      data-role="user-balance-header"
      additionalFormatting={true}
      currentAmountSize={isDesktop ? 's' : 'm'}
    />
  );
};

type UserTriggerProps = {
  name: string;
  isShowVipIcon: boolean;
  isOpen: boolean;
};

export const UserTrigger = ({
  name,
  isShowVipIcon,
  isOpen
}: UserTriggerProps) => {
  const { c } = useI18n();

  const { isDesktop } = useDeviceStore();

  const { deposit = 0, currency = null } = useActiveWalletFields([
    'deposit',
    'currency'
  ]);

  return (
    <Box align="center" className={clsx(styles.data)}>
      <Box align="center" justify="start" className={styles.userInfoWrapper}>
        <AText
          breed="BU"
          size="s"
          color="color_4"
          overflow="ellipsis"
          align="left"
        >
          {name && <span className={styles.login}>{name}</span>}
          <AmountComponent
            amount={`${c.formatCurrency(deposit)} ${currency || ''}`}
            noFormattedAmount={deposit}
            convertedAmountColor="btn_close_dark_color"
            className={clsx(
              styles.wrapperClassName,
              styles[HEADER_COLOR_SCHEME.PRIMARY]
            )}
          />
          <AmountComponent
            amount={`${c.formatCurrency(deposit)} ${currency || ''}`}
            noFormattedAmount={deposit}
            convertedAmountColor="header_balance_txt"
            className={clsx(
              styles.wrapperClassName,
              styles[HEADER_COLOR_SCHEME.SECONDARY]
            )}
          />
        </AText>
      </Box>
      <Box left="s">
        <Icon
          size="m"
          color="header_txt_1"
          data-role="user-logo-header"
          className={clsx({
            [styles.userIcon]: !isShowVipIcon
          })}
          name={`icons/user_menu/profile_${isDesktop ? 'desktop' : 'mobile'}`}
        />
      </Box>
      {isDesktop && (
        <Box align="center" className={styles.icon}>
          <Icon
            size="xs"
            name="icons/general/nav/dropdown_down"
            color="header_txt_1"
            className={clsx({
              [styles.opened]: isOpen
            })}
            data-role="header-dropdown-icon"
          />
        </Box>
      )}
    </Box>
  );
};
