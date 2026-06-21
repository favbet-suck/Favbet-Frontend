import { useEffect, useState } from 'react';
import { camelizeKeys } from 'humps';
import { uniq } from 'lodash-es';
import {
  bulletSend,
  bulletSubscribe,
  bulletUnsubscribe,
  throttleEvents
} from '@namespace/socket';
import { LINE_KEY } from '../../constants';
import { sportsbookActions, useSportsbookStore } from '../../store';
import { bulletReducersMap } from '../../store/reducers/bullet';
import type {
  BulletMessage,
  EventId,
  Line,
  LineKey,
  MarketId
} from '../../store/types';
import { buildLineRequest } from './utils';

const { UPDATE_STATE } = sportsbookActions;

export const useLineBullet = () => {
  const { lines, events, sportsBookHash } = useSportsbookStore([
    'lines',
    'events',
    'sportsBookHash'
  ]);
  const [request, setRequest] = useState<unknown>(undefined);
  const [messageString, setMessageString] = useState('');

  const [liveHash, hash] = sportsBookHash;

  useEffect(() => {
    if (hash && liveHash) {
      const [detailLineKey] =
        Object.entries(lines).find(([key]) =>
          key.includes(LINE_KEY.DETAIL_EVENT)
        ) || [];
      let sortedLines: [LineKey, Line][];
      if (detailLineKey) {
        const { [detailLineKey]: detailLine, ...otherLines } = lines;
        sortedLines = [
          ...Object.entries(otherLines),
          [detailLineKey, detailLine]
        ];
      } else {
        sortedLines = Object.entries(lines);
      }

      const allMarketsByEventIds = sortedLines.reduce<
        Record<EventId, MarketId[]>
      >(
        (memo, [lineKey, { eventsIds = [], eventsMarketsIds = {} }]) => ({
          ...memo,
          ...eventsIds.reduce(
            (acc, eventId) => ({
              ...acc,
              [eventId]:
                lineKey === detailLineKey
                  ? null
                  : uniq([
                      ...(eventsMarketsIds[eventId] || []),
                      ...(memo[eventId] || [])
                    ])
            }),
            {}
          )
        }),
        {}
      );

      const newMessageString = JSON.stringify(allMarketsByEventIds);
      const isChangedEventMarkets = messageString !== newMessageString;

      const eventsRequest = isChangedEventMarkets
        ? buildLineRequest({
            hash,
            liveHash,
            events,
            allMarketsByEventIds
          })
        : null;
      if (eventsRequest) {
        setRequest(eventsRequest);
      }

      setMessageString(newMessageString);
    }
  }, [events, lines, messageString, hash, liveHash]);

  useEffect(() => {
    if (!request) {
      return undefined;
    }

    // todo this looks like just "socketSend", not an actual subscribe. Change method to bulletSend?
    bulletSubscribe({
      name: 'line-bullet-subscribe',
      types: [],
      message: request,
      callback: () => {}
    });

    return () => bulletUnsubscribe('line-bullet-subscribe');
  }, [request]);

  useEffect(() => {
    bulletSubscribe({
      name: 'line-bullet',
      types: Object.keys(bulletReducersMap),
      callback: throttleEvents((messages: BulletMessage[]) => {
        if (Array.isArray(messages) && messages.length) {
          UPDATE_STATE(camelizeKeys(messages) as BulletMessage[]);
        }
      })
    });

    return () => {
      bulletSend({ subscribe_multiline: [] });
      bulletUnsubscribe('line-bullet');
    };
  }, []);
};
