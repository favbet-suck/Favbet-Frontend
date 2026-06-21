export type TelegramAppState = {
  initData: string | null;
};

export type ActionsCreatorParams = {
  setState: (
    callback:
      | ((state: TelegramAppState) => Partial<TelegramAppState>)
      | Partial<TelegramAppState>
  ) => void;
};
