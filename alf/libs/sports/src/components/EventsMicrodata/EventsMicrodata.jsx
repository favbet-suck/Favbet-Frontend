import { useMemo } from 'react';
import { useHead } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useEvents } from '../../store';
import { useEventsLinks } from './hooks';

export const EventsMicrodata = ({ lineKey }) => {
  const { f } = useI18n();
  const events = useEvents({ lineKey });
  const links = useEventsLinks(events);

  const head = useMemo(
    () => ({
      script: [
        {
          key: `sports-events-jsonld-${lineKey}`,
          type: 'application/ld+json',
          textContent: JSON.stringify(
            events
              .map(({ eventId, eventName, sportName, eventDt }) => {
                const link = links[eventId];

                if (!link) {
                  return null;
                }

                return {
                  '@context': 'https://schema.org',
                  '@type': 'SportsEvent',
                  name: eventName,
                  url: `${window.location?.origin}${link}`,
                  startDate: f.getDateTime({ date: eventDt }).toISO(),
                  location: {
                    '@type': 'Place',
                    name: sportName,
                    address: {
                      '@type': 'PostalAddress',
                      name: ''
                    }
                  }
                };
              })
              .filter(Boolean)
          )
        }
      ]
    }),
    [events, f, lineKey, links]
  );

  useHead(head);

  return null;
};
