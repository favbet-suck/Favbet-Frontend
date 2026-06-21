import { useMemo } from 'react';
import { useLocation } from 'react-router';
import { addSlashToPathEnd } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNavigate } from '../useNavigate';

type HistoryState = unknown;

type HistoryHandlers = {
  push: (path: string, state?: HistoryState) => void;
  replace: (path: string, state?: HistoryState) => void;
  goBack: () => void;
};

export const useHistory = (): HistoryHandlers => {
  const { language } = useI18n();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  return useMemo(() => {
    const wrappedPush = (path: string, state?: HistoryState) => {
      const nextPath = addSlashToPathEnd(path);

      if (nextPath !== `${pathname}${search}`) {
        navigate(nextPath, { state });
      }
    };

    const wrappedReplace = (path: string, state?: HistoryState) =>
      navigate(addSlashToPathEnd(path), {
        state,
        replace: true
      });

    return {
      push: wrappedPush,
      replace: wrappedReplace,
      goBack: () => navigate(-1)
    };
  }, [language, pathname, search, navigate]);
};
