import { useCallback } from 'react';
import { decamelizeKeys } from 'humps';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { ActionAttributes } from '@namespace/analytics/src/utils/types';
import { useSiteConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useUserStore } from '@namespace/user/src/store';
import { useEventFields } from '../../store';
import { useGetBroadcastLogProvider } from '../useGetBroadcastLogProvider';

type UseTrackBroadcastProps = {
  eventId: number;
};

export const useTrackBroadcast = ({ eventId }: UseTrackBroadcastProps) => {
  const isDesktopDevice = useDeviceStore('isDesktopDevice');
  const platform = isDesktopDevice ? 'web_desktop' : 'web_mobile';
  const {
    sportName = '',
    categoryName = '',
    tournamentName = '',
    eventName = ''
  } = useEventFields({
    eventId,
    fields: ['sportName', 'categoryName', 'tournamentName', 'eventName']
  });
  const userId = useUserStore('id');
  const { partnerId } = useSiteConfig();
  const broadcastProvider = useGetBroadcastLogProvider({ eventId });

  return useCallback(() => {
    logAction(
      LOG_ACTIONS.SPORTS_BOOK_BROADCAST_VIEW,
      decamelizeKeys<ActionAttributes>({
        partnerId,
        userId,
        sportName,
        categoryName,
        tournamentName,
        eventName,
        eventId,
        platform,
        broadcastProvider
      })
    );
  }, [
    broadcastProvider,
    categoryName,
    eventId,
    eventName,
    partnerId,
    platform,
    sportName,
    tournamentName,
    userId
  ]);
};
