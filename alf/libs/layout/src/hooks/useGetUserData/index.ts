import { useEffect, useRef } from 'react';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import {
  getSocketInstance,
  socketSend,
  socketSubscribe
} from '@namespace/socket';
import { useTelegramAppStore } from '@namespace/telegram-app';
import { userActions } from '@namespace/user/src/store';
import {
  IS_ANONYMOUS_MODE,
  IS_WIDGET,
  POST_MESSAGE_TYPES,
  usePostMessage,
  useWidgetStore,
  widgetActions
} from '@namespace/widget';

type SsidUpdatePayload = {
  data: {
    ssid: string;
  };
};

const { SSID, MOUNT } = POST_MESSAGE_TYPES;
const { SET_SSID } = widgetActions;

const {
  TELEGRAM_AUTH,
  FETCH_USER_DATA,
  FETCH_USER_DATA_FOR_WIDGET,
  SET_USER_INFO_LOADED
} = userActions;

type UseGetUserDataProps = {
  isSocketConnected: boolean;
};

export const useGetUserData = ({ isSocketConnected }: UseGetUserDataProps) => {
  const widgetToken = useWidgetStore('token');
  const { initData } = useTelegramAppStore();
  const { postMessage } = usePostMessage();

  const isUserDataLoaded = useRef(false);

  useEffect(() => {
    if (IS_ANONYMOUS_MODE) {
      SET_USER_INFO_LOADED(true);
    } else if (IS_WIDGET) {
      socketSubscribe({
        name: 'ssid_update',
        types: ['ssid_update'],
        callback: ({ data: { ssid } }: SsidUpdatePayload) => {
          SET_SSID(ssid);
          postMessage(SSID, ssid);

          if (widgetToken) {
            socketSend({
              cmd: 'do_proto_v1', // todo 'accounting/login'
              data: {
                query: {
                  login: {
                    variables: {
                      token: widgetToken
                    }
                  }
                }
              }
            });
          }
          FETCH_USER_DATA_FOR_WIDGET().finally(() => {
            postMessage(MOUNT, '');
          });
        }
      });
    } else if (initData) {
      const interval = setInterval(() => {
        if (getSocketInstance().isOpen) {
          clearInterval(interval);

          TELEGRAM_AUTH(initData)
            .catch(console.error)
            .finally(() =>
              FETCH_USER_DATA().catch(() => {
                if (!getSessionStorageValue(SESSION_STORAGE_KEYS.RELOAD_PAGE)) {
                  window.location.reload();
                  setSessionStorageValue(
                    SESSION_STORAGE_KEYS.RELOAD_PAGE,
                    true,
                    {
                      expires: new Date(new Date().getTime() + 600000) // 10 min
                    }
                  );
                }
              })
            );
        }
      }, 100);
    }
  }, [widgetToken, initData]);

  useEffect(() => {
    if (
      !IS_WIDGET &&
      isSocketConnected &&
      !initData &&
      !isUserDataLoaded.current
    ) {
      FETCH_USER_DATA().catch(console.error);
      isUserDataLoaded.current = true;
    }
  }, [initData, isSocketConnected]);
};
