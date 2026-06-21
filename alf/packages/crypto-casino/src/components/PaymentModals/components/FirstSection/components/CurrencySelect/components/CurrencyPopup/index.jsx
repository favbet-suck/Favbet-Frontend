import clsx from 'clsx';
import { AText, Box, Input } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { TABS } from '../../../../../../constants';
import { NotSupportedMessage } from '../../../NotSupportedMessage';

import styles from './index.module.css';

const handleIconError = (e) => {
  e.target.src = '/minio/currencies/default-icon.svg';
};

export const CurrencyPopup = ({
  popupRef,
  tab,
  search,
  filtered,
  value,
  onTabClick,
  onSearchChange,
  onItemClick,
  isAllPaymentMethodsEmpty
}) => {
  const { t } = useI18n();

  return (
    <Box
      ref={popupRef}
      className={styles.popup}
      direction="column"
      onClick={(e) => e.stopPropagation()}
    >
      <Box className={styles.tabs} justify="center" gap="m">
        <Box onClick={() => onTabClick(TABS.CRYPTO)} className={styles.tab}>
          <AText
            breed="R"
            size="m"
            className={styles.tabText}
            color={tab === TABS.CRYPTO ? 'po_txt_color_1' : 'po_txt_color_3'}
          >
            Crypto
          </AText>
          <Box className={clsx([tab === TABS.CRYPTO && styles.tabActive])} />
        </Box>
        <Box onClick={() => onTabClick(TABS.FIAT)} className={styles.tab}>
          <AText
            breed="R"
            size="m"
            className={styles.tabText}
            color={tab === TABS.FIAT ? 'po_txt_color_1' : 'po_txt_color_3'}
          >
            Fiat
          </AText>
          <Box className={clsx([tab === TABS.FIAT && styles.tabActive])} />
        </Box>
      </Box>
      {(tab === TABS.CRYPTO ||
        (tab === TABS.FIAT && !isAllPaymentMethodsEmpty)) && (
        <Box className={styles.searchRow}>
          <Input
            type="text"
            name="currencySearchInput"
            className={styles.searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('casinogames.search.button.title')}
            iconLeft={
              <Icon
                name="icons/general/state/search"
                size="m"
                color="input_txt_placeholder"
              />
            }
            value={search}
            maxLength={50}
            min={0}
            size="s"
            autoComplete="nope"
          />
        </Box>
      )}
      {!filtered.length || (isAllPaymentMethodsEmpty && tab === TABS.FIAT) ? (
        <NotSupportedMessage
          message={t(
            `web.paymentsPopup.methods.fiat.${!filtered.length ? 'noMatchFound' : 'notSupported'}`
          )}
          classNames={{
            wrapperClassName: styles.notSupportedWrapper,
            iconClassName: styles.notSupportedIcon,
            messageClassName: styles.notSupportedMessage
          }}
        />
      ) : (
        <Box
          className={styles.list}
          direction="column"
          onTouchMoveCapture={(e) => e.stopPropagation()}
        >
          {filtered.map((item) => (
            <Box
              className={clsx(
                styles.item,
                item.value === value && styles.itemActive
              )}
              onClick={() => onItemClick(item)}
              key={`${tab}-${item.value}`}
            >
              <img
                src={
                  item?.iconSrc || `/minio/currencies/wallets/${item.icon}.svg`
                }
                alt=""
                className={styles.icon}
                onError={handleIconError}
              />
              <AText color="po_txt_color_1">{item.title}</AText>
              {item.text && (
                <AText color="po_txt_color_3">{`(${item.text})`}</AText>
              )}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};
