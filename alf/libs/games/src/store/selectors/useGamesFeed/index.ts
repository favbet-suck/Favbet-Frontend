import { shallow } from 'zustand/shallow';
import { useGamesStore } from '../../store';
import { SingleFeedType } from '../../types';

export function useGamesFeed(feedName: string): SingleFeedType {
  return useGamesStore((store) => store.feeds[feedName] || {}, shallow);
}
