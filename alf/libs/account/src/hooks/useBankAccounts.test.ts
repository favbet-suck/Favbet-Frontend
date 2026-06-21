import { renderHook } from '@testing-library/react';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { useBankAccounts } from './useBankAccounts';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('@namespace/user/src/store', () => ({
  useUserStore: jest.requireActual('@namespace/user/src/store').useUserStore,
  userActions: {
    GET_BANK_ACCOUNTS: jest.fn(),
    CREATE_BANK_ACCOUNT: jest.fn(),
    DELETE_BANK_ACCOUNT: jest.fn(),
    UPDATE_BANK_ACCOUNT: jest.fn()
  }
}));

const {
  GET_BANK_ACCOUNTS,
  CREATE_BANK_ACCOUNT,
  DELETE_BANK_ACCOUNT,
  UPDATE_BANK_ACCOUNT
} = jest.mocked(userActions);

describe('useBankAccounts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState({ bankAccounts: [] });
  });

  it('should fetch bank accounts on mount', () => {
    renderHook(() => useBankAccounts());

    expect(GET_BANK_ACCOUNTS).toHaveBeenCalledTimes(1);
  });

  it('should return empty array when no bank accounts', () => {
    const { result } = renderHook(() => useBankAccounts());

    expect(result.current.bankAccounts).toEqual([]);
  });

  it('should return bank accounts from store', () => {
    const mockAccounts = [
      { id: 1, accountNumber: '1234' },
      { id: 2, accountNumber: '5678' }
    ];
    useUserStore.setState({ bankAccounts: mockAccounts });

    const { result } = renderHook(() => useBankAccounts());

    expect(result.current.bankAccounts).toEqual(mockAccounts);
  });

  it('should find current account by accountId', () => {
    const mockAccounts = [
      { id: 1, accountNumber: '1234' },
      { id: 2, accountNumber: '5678' }
    ];
    useUserStore.setState({ bankAccounts: mockAccounts });

    const { result } = renderHook(() => useBankAccounts(1));

    expect(result.current.currentAccount).toEqual({
      id: 1,
      accountNumber: '1234'
    });
  });

  it('should find current account by string accountId', () => {
    const mockAccounts = [
      { id: 1, accountNumber: '1234' },
      { id: 2, accountNumber: '5678' }
    ];
    useUserStore.setState({ bankAccounts: mockAccounts });

    const { result } = renderHook(() => useBankAccounts('2'));

    expect(result.current.currentAccount).toEqual({
      id: 2,
      accountNumber: '5678'
    });
  });

  it('should return undefined for currentAccount when accountId not provided', () => {
    const mockAccounts = [{ id: 1, accountNumber: '1234' }];
    useUserStore.setState({ bankAccounts: mockAccounts });

    const { result } = renderHook(() => useBankAccounts());

    expect(result.current.currentAccount).toBeUndefined();
  });

  it('should delete bank account', () => {
    const { result } = renderHook(() => useBankAccounts(1));

    result.current.onDelete();

    expect(DELETE_BANK_ACCOUNT).toHaveBeenCalledWith(1);
  });

  it('should not delete when accountId not provided', () => {
    const { result } = renderHook(() => useBankAccounts());

    result.current.onDelete();

    expect(DELETE_BANK_ACCOUNT).not.toHaveBeenCalled();
  });

  it('should create bank account', async () => {
    (CREATE_BANK_ACCOUNT as jest.Mock).mockResolvedValue({ id: 3 });

    const { result } = renderHook(() => useBankAccounts());
    const newAccount = { accountNumber: '9999' };

    await result.current.onCreate(newAccount);

    expect(CREATE_BANK_ACCOUNT).toHaveBeenCalledWith(newAccount);
  });

  it('should update bank account', () => {
    const mockAccounts = [{ id: 1, accountNumber: '1234', name: 'Old Name' }];
    useUserStore.setState({ bankAccounts: mockAccounts });

    const { result } = renderHook(() => useBankAccounts(1));

    result.current.onUpdate({ name: 'New Name' });

    expect(UPDATE_BANK_ACCOUNT).toHaveBeenCalledWith({
      id: 1,
      accountNumber: '1234',
      name: 'New Name',
      bankAccountId: 1
    });
  });

  it('should return false when updating without currentAccount', () => {
    useUserStore.setState({ bankAccounts: [] });

    const { result } = renderHook(() => useBankAccounts(999));

    const updateResult = result.current.onUpdate({ name: 'New Name' });

    expect(updateResult).toBe(false);
    expect(UPDATE_BANK_ACCOUNT).not.toHaveBeenCalled();
  });
});
