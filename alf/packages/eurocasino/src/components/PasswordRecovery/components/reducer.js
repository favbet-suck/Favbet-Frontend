export const ACTIONS = {
  APPLY_TAB_AND_PREFILLS: 'APPLY_TAB_AND_PREFILLS',
  HIDE_NOTIFICATION: 'HIDE_NOTIFICATION',
  CLEAR_PREFILL_VALUE: 'CLEAR_PREFILL_VALUE'
};

export const reducer = (state, action) => {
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
