import { BasePreMatchTournamentEvents } from '../BasePreMatchTournamentEvents';
import { EventsLineExtendedHeader } from './components/EventsLineExtendedHeader';

export const PreMatchTournamentEventsExtended = () => (
  <BasePreMatchTournamentEvents
    EventsLineHeaderComponent={EventsLineExtendedHeader}
  />
);
