import { UseBoundStoreWithEqualityFn } from 'zustand/traditional';
import { StoreApi } from 'zustand/vanilla';

export type EqualityFn = <T>(a: T, b: T) => boolean;

export type SetInitialState<State> = {
  (state: State): void;
  (stateCreator: (state: State) => State): void;
};

export type ExtendedStoreApi<State> = StoreApi<State> & {
  setInitialState: SetInitialState<State>;
};

export type StoreHook<State> = UseBoundStoreWithEqualityFn<
  ExtendedStoreApi<State>
>;

export type SmartSelectorsHook<State> = {
  (): State;
  <Key extends keyof State>(selector: Key, equals?: EqualityFn): State[Key];
  <Key extends keyof State>(
    selector: Key[],
    equals?: EqualityFn
  ): Pick<State, Key>;
  <RetVal>(selector: (state: State) => RetVal, equals?: EqualityFn): RetVal;
};

export type SmartStoreHook<State> = StoreHook<State> &
  SmartSelectorsHook<State>;

export type PartnerConfig = Record<string, unknown>;

export type BaseStore<State> = SmartStoreHook<State> & {
  initialize?: (partnerConfig: PartnerConfig, ssrState?: State) => void;
  isSsrInitializer?: boolean;
};

export type Init<State> = (
  partnerConfig: PartnerConfig,
  ssrState?: State
) => (state: State) => State;
