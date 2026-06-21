type StateTypeProps = {
  initialTabIndex: number;
  prefillValue: string;
  isShowNotification: boolean;
  notificationMessage: string;
};

type ActionType = {
  type: string;
  payload?: {
    type: string;
    index: number;
    prefillValue: string;
    message: string;
  };
};

export const ACTIONS = {
  APPLY_TAB_AND_PREFILLS: 'APPLY_TAB_AND_PREFILLS',
  HIDE_NOTIFICATION: 'HIDE_NOTIFICATION',
  CLEAR_PREFILL_VALUE: 'CLEAR_PREFILL_VALUE'
} as const;

export const reducer = (state: StateTypeProps, action: ActionType) => {
  const { index, prefillValue = '', message = '' } = action.payload || {};
  switch (action.type) {
    case ACTIONS.APPLY_TAB_AND_PREFILLS:
      return {
        ...state,
        initialTabIndex: index,
        prefillValue,
        isShowNotification: Boolean(message),
        notificationMessage: message
      };
    case ACTIONS.HIDE_NOTIFICATION:
      return { ...state, isShowNotification: false, notificationMessage: '' };
    case ACTIONS.CLEAR_PREFILL_VALUE:
      return { ...state, prefillValue: '', initialTabIndex: index };
    default:
      return state;
  }
};
