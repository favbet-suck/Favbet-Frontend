import { useState } from 'react';
import clsx from 'clsx';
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
      size="m"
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
      size="m"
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
  minAmount,
  t,
  confirmations,
  tag
}) => {
  return (
    <Box direction="column" width="100%" gap="ms">
      <DepositAddressInput
        depositAddress={depositAddress}
        currencyCodeText={currencyCodeText}
        t={t}
      />
      {tag && <TagInput value={tag} t={t} />}
      <Box gap="m">
        <Box padding="xs" className={styles.qrCodeWrapper}>
          <QRCode value={depositAddress} size={100} />
        </Box>
        <Box direction="column" gap="m">
          <AText color="txt_color_3" size="l">
            {t('web.deposits.deposit_address.hint.1', [
              currencyCode,
              confirmations
            ])}
          </AText>
          <AText color="txt_color_3" size="l">
            {`${t(
              'web.deposits.deposit_address.hint.2'
            )} ${minAmount} ${currencyCode}`}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};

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
    <Box direction="column" flexGrow={1} gap={tag ? 'ms' : 's'}>
      <DepositAddressInput
        depositAddress={depositAddress}
        currencyCodeText={currencyCodeText}
        t={t}
      />
      <Box direction="column" gap="s">
        {tag && <TagInput value={tag} t={t} />}
        <Box
          align="center"
          gap="xs"
          onClick={() => setIsShowQR(!isShowQR)}
          justify="between"
        >
          <AText color="input_help_txt" size="s">
            {`${t(
              'web.deposits.deposit_address.hint.2'
            )} ${minAmount} ${currencyCode}`}
          </AText>
          <Box gap="s" align="center">
            <AText color="txt_link" size="s">
              {isShowQR
                ? t('web.deposits.deposit_address.qr.hide')
                : t('web.deposits.deposit_address.qr.show')}
            </AText>
            <Icon
              size="s"
              className={clsx(isShowQR && styles.closeIcon)}
              color="txt_link"
              name={
                isShowQR ? 'icons/general/action/close' : 'icons/general/frame'
              }
            />
          </Box>
        </Box>
        {isShowQR && (
          <Box gap="m" margin="ms 0 0">
            <Box padding="xs" className={styles.qrCodeWrapper}>
              <QRCode value={depositAddress} size={86} />
            </Box>
            <Box direction="column" gap="m">
              <AText color="txt_color_3" size="l">
                {t('web.deposits.deposit_address.hint.1', [
                  currencyCode,
                  confirmations
                ])}
              </AText>
              <AText color="txt_color_3" size="l">
                {`${t(
                  'web.deposits.deposit_address.hint.2'
                )} ${minAmount} ${currencyCode}`}
              </AText>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

const SkeletonView = ({ t, currencyCodeText }) => {
  return (
    <Box
      direction="column"
      width="100%"
      flexGrow={1}
      flexShrink={0}
      className={styles.skeletonLinesWrapper}
    >
      <Box gap="ms" direction="column">
        <Box direction="column" gap="s">
          <Label color="input_label_txt">
            {`${currencyCodeText} ${t('web.deposits.deposit_address.label')}`}
          </Label>
          <Box direction="column" gap="xs">
            <Box className={styles.skeletonLine} />
            <Box
              className={clsx(styles.skeletonLine, styles.skeletonLineSmall)}
            />
          </Box>
        </Box>
        <Box gap="m" className={styles.skeletonSquareWrapper}>
          <Box className={styles.skeletonSquare} />
          <Box
            direction="column"
            gap="m"
            className={styles.skeletonLinesWrapper}
          >
            <Box
              className={clsx(styles.skeletonLine, styles.skeletonLineMedium)}
            />
            <Box
              className={clsx(styles.skeletonLine, styles.skeletonLineMedium)}
            />
          </Box>
        </Box>
      </Box>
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

  const { depositAddress, tag, isAddressLoading } = useGetDepositAddress();

  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  if (isAddressLoading) {
    return (
      <Box gap="m">
        <SkeletonView t={t} currencyCodeText={currencyCodeText} />
      </Box>
    );
  }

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
