import { useEffect, useState } from 'react';
import { matchPath } from 'react-router';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { getIsPasswordDefined } from '../../api';
import { userActions, useUserStore } from '../../store';

const { SET_IS_PASSWORD_DEFINED } = userActions;

export const useLoadIsPasswordDefined = ({
  isLoadOnProfileOnly = true
} = {}) => {
  const isPasswordDefined = useUserStore('isPasswordDefined');
  const { authConfig = {}, enablePasswordDefinitionCheck = false } =
    useOtherSettings();
  const { isAuthViaSocialsEnabled } = authConfig;
  const { pathname } = useLocation();
  const { profilePage } = useGeneralRoutes();

  const [isLoading, setIsLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(
    () => isPasswordDefined !== undefined
  );

  const isProfilePage = matchPath({ path: profilePage, end: true }, pathname);

  useEffect(() => {
    if (
      isLoadOnProfileOnly &&
      !isProfilePage &&
      !enablePasswordDefinitionCheck
    ) {
      setIsLoaded(true);
      SET_IS_PASSWORD_DEFINED(true);
      return;
    }

    const fetchPasswordDefined = async () => {
      try {
        if (isLoaded || isLoading) {
          return;
        }

        if (!isAuthViaSocialsEnabled) {
          setIsLoaded(true);
          SET_IS_PASSWORD_DEFINED(true);

          return;
        }

        setIsLoading(true);

        const result = await getIsPasswordDefined();
        const { data, status } = result || {};

        if (status !== 'success') {
          throw new Error('Failed to fetch password defined status', data);
        }

        SET_IS_PASSWORD_DEFINED(data?.data);
        setIsLoading(false);
        setIsLoaded(true);
      } catch (error) {
        console.error(error);

        setIsLoading(false);
        setIsLoaded(true);
      }
    };

    fetchPasswordDefined();
  }, [
    SET_IS_PASSWORD_DEFINED,
    isLoaded,
    isAuthViaSocialsEnabled,
    isProfilePage,
    isLoading,
    isLoadOnProfileOnly
  ]);

  return {
    isPasswordDefinedLoaded: isLoaded,
    isPasswordDefined
  };
};
