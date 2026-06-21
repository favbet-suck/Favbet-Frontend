import { useContext } from 'react';
import { USER_GROUP_TYPES } from '@namespace/user/src/constants';
import { PageContext } from '../../store/page/context';

export const useIsPageForLoggedUser = (): boolean => {
  const { page } = useContext(PageContext);
  const { pageConfig = {} } = page || {};
  const { userSegments = [] } = pageConfig;

  return userSegments.includes(USER_GROUP_TYPES.USER);
};
