import { SearchEmpty } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import EventsGroup from './EventsGroup';

export const SearchResults = ({
  events = [],
  query,
  onSelect,
  totalEventsCount
}) => {
  const { t } = useI18n();

  if (totalEventsCount > 0) {
    return events.map(({ serviceId, events: list }) =>
      !list.length ? null : (
        <EventsGroup
          key={serviceId}
          query={query}
          onSelect={onSelect}
          type={serviceId}
          events={list}
        />
      )
    );
  }

  return <SearchEmpty text={t('sports.search.notFound')} />;
};
