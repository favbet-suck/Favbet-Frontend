import { useState } from 'react';
import { AText, Box, InputCopy, Label, QRCode } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PAYMENT_TYPES, useGetPaymentService } from '@namespace/payments-sw';
import { useGetDepositAddress } from '../../../../hooks';

import styles from './index.module.css';

const DepositAddressInput = ({ depositAddress, currencyCodeText, t }) => (
  <Box direction="column" gap="s">
    <Label color="input_label_txt">
      {`${currencyCodeText} ${t('web.deposits.deposit_address.label')}`}
    </Label>
    <InputCopy
      className={styles.addressInput}
      iconColor="input_border_focus_1"
      tooltipColor="input_txt"
      size="s"
      value={depositAddress}
      tooltipText={t('input.copy.tooltip')}
    />
  </Box>
);

const TagInput = ({ value, t }) => (
  <Box direction="column" gap="s">
    <Label color="input_label_txt">{t('crypto.address.field.memo')}</Label>
    <InputCopy
      className={styles.addressInput}
      iconColor="input_border_focus_1"
      tooltipColor="input_txt"
      size="s"
      value={value}
      tooltipText={t('input.copy.tooltip')}
      disabled={true}
    />
  </Box>
);

const DesktopView = ({
  depositAddress,
  currencyCode,
  currencyCodeText,
  confirmations,
  minAmount,
  tag,
  t
}) => (
  <>
    <Box padding="s" className={styles.qrCodeWrapper}>
      <QRCode value={depositAddress} size={144} />
    </Box>
    <Box
      direction="column"
      gap="m"
      width="100%"
      className={styles.inputContainer}
    >
      <Box gap="m" direction="column">
        <DepositAddressInput
          depositAddress={depositAddress}
          currencyCodeText={currencyCodeText}
          t={t}
        />
        {tag && <TagInput value={tag} t={t} />}
      </Box>
      <AText color="txt_color_1">
        {t('web.deposits.deposit_address.hint.1', [
          currencyCode,
          confirmations
        ])}
      </AText>
      <AText color="txt_color_2">
        {`${t(
          'web.deposits.deposit_address.hint.2'
        )} ${minAmount} ${currencyCode}`}
      </AText>
    </Box>
  </>
);

const MobileView = ({
  depositAddress,
  currencyCode,
  currencyCodeText,
  minAmount,
  t,
  confirmations,
  tag
}) => {
  const [isShowQR, setIsShowQR] = useState(false);

  return (
    <Box direction="column" width="100%" className={styles.inputContainer}>
      <DepositAddressInput
        depositAddress={depositAddress}
        currencyCodeText={currencyCodeText}
        t={t}
      />
      {tag && <TagInput value={tag} t={t} />}
      <Box
        direction="row"
        gap="xs"
        align="center"
        justify="between"
        margin="s 0 0"
      >
        <AText color="txt_color_2" size="s">
          {`${t(
            'web.deposits.deposit_address.hint.2'
          )} ${minAmount} ${currencyCode}`}
        </AText>

        <Box align="center" gap="xs" onClick={() => setIsShowQR(!isShowQR)}>
          <AText color="txt_color_2" size="s">
            {isShowQR
              ? t('web.deposits.deposit_address.qr.hide')
              : t('web.deposits.deposit_address.qr.show')}
          </AText>
          <Icon
            size="s"
            color="txt_color_2"
            name={
              isShowQR ? 'icons/general/action/close' : 'icons/general/frame'
            }
          />
        </Box>
      </Box>
      {isShowQR && (
        <Box gap="m" margin="ms 0 0">
          <Box padding="s" className={styles.qrCodeWrapper}>
            <QRCode value={depositAddress} size={100} />
          </Box>
          <AText color="txt_color_1">
            {t('web.deposits.deposit_address.hint.1', [
              currencyCode,
              confirmations
            ])}
          </AText>
        </Box>
      )}
    </Box>
  );
};

export const DepositAddressField = () => {
  const {
    currencyCode,
    currencyCodeText,
    activeNetwork = {}
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { min: minAmount, confirmations } = activeNetwork;

  const { depositAddress, tag } = useGetDepositAddress();

  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  if (!depositAddress) {
    return null;
  }

  const ViewComponent = isDesktop ? DesktopView : MobileView;

  return (
    <Box gap="m">
      <ViewComponent
        depositAddress={depositAddress}
        currencyCode={currencyCode}
        currencyCodeText={currencyCodeText}
        confirmations={confirmations}
        minAmount={minAmount}
        tag={tag}
        t={t}
      />
    </Box>
  );
};
