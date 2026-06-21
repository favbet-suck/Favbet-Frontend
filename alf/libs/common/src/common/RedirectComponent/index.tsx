import { ReactElement, useEffect, useRef } from 'react';
import { Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logNewRelicAction } from '@namespace/analytics';
import { useComponentConfig } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { Loader } from '../Loader';

import styles from './index.module.css';

const logRedirectAction = (redirectType?: string | number | null): void => {
  if (redirectType == null) {
    return;
  }

  logNewRelicAction(LOG_ACTIONS.REDIRECT, { redirectType });
};

const mergeRedirectLink = (redirectLink: string): string => {
  const url = new URL(redirectLink, window.location.origin);
  const currentSearchParams = new URLSearchParams(window.location.search);

  currentSearchParams.forEach((value, key) => {
    url.searchParams.set(key, value);
  });

  return url.pathname + url.search;
};

export const RedirectComponent = (): ReactElement => {
  const { redirectLink, logRedirectType, preserveSearch } =
    useComponentConfig();
  const { push } = useHistory();
  const pushRef = useRef<typeof push>(push);

  useEffect(() => {
    pushRef.current = push;
  }, [push]);

  useEffect(() => {
    if (redirectLink == null) {
      return;
    }

    logRedirectAction(logRedirectType);

    const link = preserveSearch
      ? mergeRedirectLink(redirectLink)
      : redirectLink;

    pushRef.current(link);
  }, [logRedirectType, preserveSearch, redirectLink]);

  return (
    <div className={styles.wrapper}>
      <Overlay classNames={{ wrapperClass: styles.overlay }}>
        <Loader />
      </Overlay>
    </div>
  );
};
