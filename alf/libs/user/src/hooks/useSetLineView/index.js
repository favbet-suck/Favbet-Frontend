import { useEffect } from 'react';
import { LINE_VIEW_TYPES } from '@namespace/common/src/constants';
import { useUserSettings } from '@namespace/common/src/hooks/useUserSettings';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { userActions } from '../../store';

const { SET_LINE_VIEW } = userActions;

export const useSetLineView = () => {
  const { defaultLineViewType } = useUserSettings();
  let configLineViewType = defaultLineViewType;

  if (
    configLineViewType == null ||
    // validate settings
    !Object.values(LINE_VIEW_TYPES).includes(configLineViewType)
  ) {
    configLineViewType = LINE_VIEW_TYPES.BUTTON;
  }

  useEffect(() => {
    SET_LINE_VIEW(
      getLocalStorageValue(LOCAL_STORAGE_KEYS.LINE_VIEW) || configLineViewType
    );
  }, [configLineViewType]);
};
