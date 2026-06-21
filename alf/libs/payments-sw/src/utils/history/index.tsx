import type { FC, ReactElement } from 'react';
import { noop } from 'lodash-es';
import { FontStatusConfig } from '@alf/uikit';
import {
  DATES_OPTION_FILTER,
  DateSelect,
  FILTER_ALL_VALUE,
  TRANSACTIONS_STATUS_FILTER
} from '@namespace/common';
import { type TFunction } from '@namespace/i18n';
import { CellWrapper } from '../../common/TransactionsHistory/CellWrapper';
import { DateColumn } from '../../common/TransactionsHistory/DateColumn';
import { ReceiptColumn } from '../../common/TransactionsHistory/ReceiptColumn';
import { ReceiptOrCancelTransactionColumn } from '../../common/TransactionsHistory/ReceiptOrCancelTransactionColumn';
import { StatusColumn } from '../../common/TransactionsHistory/StatusColumn';
import { WalletColumn } from '../../common/TransactionsHistory/WalletColumn';
import { PAYMENT_TYPES } from '../../constants';
import {
  AMOUNT_FILTER,
  DEPOSIT_AMOUNT_FILTER,
  FILTER_FIELDS,
  WITHDRAW_AMOUNT_FILTER
} from '../../constants/filter';
import { Option, PaymentType } from '../../types/common';
import { FilterField, SourceItem } from '../../types/history';

interface GetFilterFieldsConfigParams {
  t: TFunction;
  usedSidList: Option[];
  type: 'deposit' | 'withdraw';
  fields?: readonly FilterField[];
  amountFilterOptions: Option[];
  maxMinDate?: unknown;
  defaultDateOptionId?: string;
}

interface FieldComponentProps {
  [key: string]: unknown;
}

interface FieldConfig {
  key: string;
  'data-role': string;
  label: string;
  options: Option[];
  Component?: FC<FieldComponentProps>;
  componentProps?: FieldComponentProps;
  defaultValue?: string;
}

export const TRANSACTIONS_TYPE_FILTER = [
  {
    value: FILTER_ALL_VALUE,
    label: 'web.balance.deposithistory.filter_all'
  },
  {
    value: 'admin',
    label: 'web.balance.deposithistory.filter.type.admin'
  },
  {
    value: 'bonus',
    label: 'web.balance.deposithistory.filter.type.bonus'
  }
];

export const getFilterFieldsConfig = ({
  t,
  usedSidList,
  type,
  fields = FILTER_FIELDS,
  amountFilterOptions,
  maxMinDate,
  defaultDateOptionId
}: GetFilterFieldsConfigParams): FieldConfig[] => {
  const fieldsConfig: Record<FilterField, FieldConfig> = {
    status: {
      key: 'status',
      'data-role': 'payments-state-filter',
      label: 'web.balance.deposithistory.filter.status',
      options: TRANSACTIONS_STATUS_FILTER
    },
    dateOptionId: {
      key: 'dateOptionId',
      'data-role': 'payments-dateOptionId-filter',
      label: 'web.balance.deposithistory.filter.daterange',
      options: DATES_OPTION_FILTER,
      defaultValue: defaultDateOptionId,
      Component: DateSelect,
      componentProps: {
        isWithDateRange: true,
        maxMinDate,
        okLabel: t('datePicker.ok'),
        cancelLabel: t('datePicker.cancel')
      }
    },
    wallet: {
      key: 'wallet',
      'data-role': 'payments-wallet-filter',
      label: 'web.balance.deposithistory.filter.wallet',
      options: [
        {
          value: FILTER_ALL_VALUE,
          label: 'web.balance.deposithistory.filter_all'
        },
        ...usedSidList
      ]
    },
    amount: {
      key: 'amount',
      'data-role': 'payments-amount-filter',
      label: 'balance.depositHistory.filter.amount',
      options: amountFilterOptions || getAmountFilter(type)
    },
    type: {
      key: 'type',
      'data-role': 'payments-type-filter',
      label: 'web.balance.deposithistory.filter.type',
      options: TRANSACTIONS_TYPE_FILTER
    }
  };

  return fields.map((fieldKey) => fieldsConfig[fieldKey]);
};

export interface FormattedItem {
  id: number;
  objectId: string;
  walletId: string;
  cardMask: string;
  status: ReactElement;
  date: ReactElement;
  wallet: ReactElement;
  details: ReactElement;
  amount: string;
  isChild?: boolean;
  receipt: ReactElement;
  tableRowDataRole: string;
  type: string;
  cancelAllowed?: boolean;
  receiptOrCancelTransaction: ReactElement;
}

interface ReceiptIconsOptions {
  receiptIconColor?: string;
  wrapperClassName?: string;
}

interface FormatDataParams {
  source: SourceItem[];
  type: string;
  isNeedDoneTime: boolean;
  isFromUTC?: boolean;
  fontStatusConfig: FontStatusConfig;
  receiptIconsOptions?: ReceiptIconsOptions;
  reloadHistory?: () => void;
}

export const formatData = ({
  source,
  type,
  isNeedDoneTime,
  isFromUTC = false,
  fontStatusConfig,
  receiptIconsOptions,
  reloadHistory = noop
}: FormatDataParams): FormattedItem[] =>
  source.map(
    (
      {
        amount,
        details,
        walletId,
        serviceId,
        currency,
        cardMask,
        objectId,
        id,
        isSplittedChild,
        checkLink,
        refundCheckLink,
        type: transactionType,
        cancelAllowed,

        ...rest
      },
      index
    ) => ({
      id,
      objectId,
      walletId,
      cardMask,
      status: (
        <CellWrapper isChild={isSplittedChild}>
          <StatusColumn
            fontStatusConfig={fontStatusConfig}
            type={type}
            {...rest}
          />
        </CellWrapper>
      ),
      date: (
        <CellWrapper isChild={isSplittedChild}>
          <DateColumn
            isNeedDoneTime={isNeedDoneTime}
            fromUTC={isFromUTC}
            {...rest}
          />
        </CellWrapper>
      ),
      wallet: (
        <CellWrapper isChild={isSplittedChild}>
          <WalletColumn serviceId={serviceId} />
        </CellWrapper>
      ),
      details: <CellWrapper isChild={isSplittedChild}>{details}</CellWrapper>,
      amount: `${amount} ${currency}`,
      isChild: isSplittedChild,
      receipt: (
        <CellWrapper isChild={isSplittedChild}>
          <ReceiptColumn
            receiptUrl={checkLink}
            receiptReturnUrl={refundCheckLink}
            iconOptions={receiptIconsOptions}
          />
        </CellWrapper>
      ),
      tableRowDataRole: 'transaction-row',
      type: transactionType,
      receiptOrCancelTransaction: (
        <CellWrapper isChild={isSplittedChild}>
          <ReceiptOrCancelTransactionColumn
            receiptUrl={checkLink}
            receiptReturnUrl={refundCheckLink}
            iconOptions={receiptIconsOptions}
            id={id}
            amount={amount}
            cancelAllowed={cancelAllowed}
            isChild={isSplittedChild}
            parent={isSplittedChild ? source?.[index - 1] : null}
            hasChild={source?.[index + 1]?.isSplittedChild}
            reloadHistory={reloadHistory}
          />
        </CellWrapper>
      ),
      cancelAllowed
    })
  );

export const getAmountFilter = (type: PaymentType): Option[] => {
  const isDeposit = type === PAYMENT_TYPES.DEPOSIT;
  const filterOptionsByType = isDeposit
    ? DEPOSIT_AMOUNT_FILTER
    : WITHDRAW_AMOUNT_FILTER;
  return [...AMOUNT_FILTER, ...filterOptionsByType];
};
