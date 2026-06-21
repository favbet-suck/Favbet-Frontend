import { useCallback, useEffect } from 'react';
import { userActions, useUserStore } from '@namespace/user/src/store';

const {
  GET_BANK_ACCOUNTS,
  CREATE_BANK_ACCOUNT,
  DELETE_BANK_ACCOUNT,
  UPDATE_BANK_ACCOUNT
} = userActions;

type BankAccount = {
  id: number;
  [key: string]: unknown;
};

export const useBankAccounts = (accountId?: string | number) => {
  const bankAccounts = (useUserStore('bankAccounts') as BankAccount[]) ?? [];
  const currentAccount = accountId
    ? bankAccounts.find(({ id }) => id === Number(accountId))
    : undefined;

  useEffect(() => {
    GET_BANK_ACCOUNTS();
  }, []);

  const onDelete = useCallback(() => {
    if (accountId) {
      DELETE_BANK_ACCOUNT(accountId);
    }
  }, [accountId]);

  const onCreate = useCallback(
    async (data: Partial<BankAccount>) => CREATE_BANK_ACCOUNT(data),
    []
  );

  const onUpdate = useCallback(
    (data: Partial<BankAccount>) => {
      if (currentAccount) {
        return UPDATE_BANK_ACCOUNT({
          ...currentAccount,
          ...data,
          bankAccountId: accountId
        });
      }
      return false;
    },
    [accountId, currentAccount]
  );

  return {
    bankAccounts,
    onDelete,
    onCreate,
    onUpdate,
    currentAccount
  };
};
