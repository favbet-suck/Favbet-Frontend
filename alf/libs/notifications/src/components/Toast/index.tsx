import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useOtherSettings } from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import DefaultToast from '../../common/DefaultToast';
import { notificationsActions, useNotificationsStore } from '../../store';

const { closeToast } = notificationsActions;

export const Toast = () => {
  const { notificationConfigs = {} } = useOtherSettings();

  const { isShortToast = false } = notificationConfigs;

  const { isShown, message, notificationType, timeout } =
    useNotificationsStore('toast');

  const [timer, setTimer] = useState(timeout);

  const mouseEnterHandler = useCallback(() => setTimer(null), []);
  const mouseLeaveHandler = useCallback(() => setTimer(timeout), [timeout]);

  const closeCallback = useCallback(() => {
    closeToast();
    mouseLeaveHandler();
  }, [mouseLeaveHandler]);

  useTimeout(closeCallback, isShown ? timer : null);

  const container = useMemo(
    () => document.getElementById('notifications') || document.body,
    []
  );

  useEffect(() => {
    if (!isShown) {
      setTimer(timeout);
    }
  }, [timeout, isShown]);

  if (!isShown) {
    return null;
  }

  return createPortal(
    <DefaultToast
      notificationProps={{ message }}
      type={notificationType}
      onClose={closeCallback}
      onMouseEnter={mouseEnterHandler}
      onMouseLeave={mouseLeaveHandler}
      isShortToast={isShortToast}
    />,
    container
  );
};
