import { ButtonActionTypes, ButtonIndents } from '@alf/uikit';
import { ActionTypes } from '@alf/uikit/src/components/Button/types';

type ClassNames = {
  wrapperClass?: string;
  wrapperCriticalCloseClass?: string;
  wrapperCriticalTextClass?: string;
  wrapperCriticalButtonClass?: string;
  textClass?: string;
  closeClass?: string;
};

export type CriticalNotificationSettings = {
  withOverlay?: boolean;
  hideDelay?: number | null;
  criticalButtonActionType?: ButtonActionTypes;
  criticalButtonIntent?: ButtonIndents;
  classNames?: ClassNames;
  buttonType?: string;
  buttonColor?: ActionTypes;
};
