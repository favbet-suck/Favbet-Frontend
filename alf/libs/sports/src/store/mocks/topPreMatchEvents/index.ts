import { MODE } from '../../../constants';
import type { TopEvent } from '../../types';
import { MockCategoryA } from '../category';
import { MockEventA } from '../event';
import { MockSportA } from '../sport';
import { MockTournamentA } from '../tournaments';

export const MockTopPreMatchEvents: TopEvent[] = [
  {
    enabled: true,
    presetName: 'austria-france',
    to: '2025-06-05T23:59:00.000Z',
    from: '2025-03-20T07:00:00.000Z',
    desktop: {
      translationKey: 'content.austria-france',
      defaultImageLink: '/minio/presets/NationsLeague/4.10/Spain - France.png',
      images: []
    },
    mobile: {
      translationKey: 'content.austria-france',
      defaultImageLink: '/minio/presets/NationsLeague/4.10/Spain - France.png',
      images: []
    },
    source: 'events',
    tournaments: [],
    events: [
      {
        eventId: MockEventA.eventId,
        serviceId: MODE.PRE_MATCH,
        sportId: MockSportA.sportId,
        categoryId: MockCategoryA.categoryId,
        tournamentId: MockTournamentA.tournamentId,
        inprogress: false
      }
    ],
    presetId: 'austria-france',
    translation: 'Austria France'
  },
  {
    enabled: true,
    presetName: 'counterstrike',
    to: '2025-06-22T20:00:00.000Z',
    from: '2025-06-01T06:00:00.000Z',
    desktop: {
      translationKey: 'content.preset.cs',
      defaultImageLink: '/minio/presets/sports/60_cs2.png',
      images: []
    },
    mobile: {
      translationKey: 'content.preset.cs',
      defaultImageLink: '/minio/presets/sports/60_cs2.png',
      images: []
    },
    source: 'tournaments',
    tournaments: [
      {
        tournamentId: MockTournamentA.tournamentId,
        serviceId: MODE.PRE_MATCH,
        sportId: MockSportA.sportId,
        categoryId: MockCategoryA.categoryId
      }
    ],
    events: [],
    presetId: 'counterstrike',
    translation: 'Counter Strike'
  }
] as unknown as TopEvent[];
