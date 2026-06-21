import { useCallback, useEffect, useState } from 'react';
import { camelizeKeys } from 'humps';
import { isEmpty } from 'ramda';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { socketSend } from '@namespace/socket';
import {
  NewLimitData,
  UpdatedLimit,
  UserLimitPeriod
} from '../../components/Limits/types';
import { API_SOCKET_ENDPOINT, commandsMap } from '../../constants';

type UseLimitsReturn = [
  Partial<NewLimitData[]> | object, // limitData
  (data: NewLimitData) => Promise<void>, // saveLimit
  { isLoading: boolean }, // isLoading
  boolean // isLoaded
];

type DataType = {
  [key: string]: UpdatedLimit | object;
};

const useLimits = (
  type: string,
  defaultState: Partial<UserLimitPeriod[]> | object = {}
): UseLimitsReturn => {
  const { successNotification, errorNotification } = useNotifications();
  const [limitData, setLimitData] = useState(defaultState);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const { t } = useI18n();

  const setData = useCallback(
    (data: DataType) => {
      if (!isEmpty(data[type])) {
        setLimitData(data[type]);
      }
    },
    [setLimitData, type]
  );

  const saveLimit = useCallback(
    async (data: NewLimitData) => {
      setIsLoading(true);

      try {
        const response = await socketSend({
          cmd: API_SOCKET_ENDPOINT,
          data: {
            mutation: {
              [commandsMap[type]]: {
                variables: data
              }
            }
          }
        });

        setData(camelizeKeys(response.data));
        successNotification(t('responsibleGambling.limits.saveSuccess'));
      } catch {
        errorNotification(t('responsibleGambling.limits.saveError'));
      } finally {
        setIsLoading(false);
      }
    },
    [type, setData, t, successNotification, errorNotification]
  );

  useEffect(() => {
    setIsLoaded(false);
    socketSend({
      cmd: 'do_proto_v1',
      data: {
        query: {
          [commandsMap[type]]: {}
        }
      }
    }).then((data: { data: DataType }) => {
      // TODO: Improve Typing - Replace 'as' assertion with proper type definition.
      setData(camelizeKeys(data.data) as DataType);
      setIsLoaded(true);
    });
  }, [type, setData]);
  return [limitData, saveLimit, { isLoading }, isLoaded];
};

export default useLimits;
