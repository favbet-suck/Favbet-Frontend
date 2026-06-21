#  Helpers Store

```ts
type BetSlipState = {
  basketNumber: number,
  nonEmptyBaskets: unknown[]
}

const initialState: BetSlipState = {
  basketNumber: 0,
  nonEmptyBaskets: []
};

export const useBetslipLsStore = createHookStore<BetSlipState>(
  STORE_NAMES.BETSLIP_LS,
  initialState,
  [[persist, { name: LOCAL_STORAGE_KEYS.BETSLIP_LS_STORE }]]
);
```