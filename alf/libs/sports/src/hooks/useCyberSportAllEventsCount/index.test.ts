import { renderHook } from '@testing-library/react';
import { useCyberSportCategories } from '../../store';
import { useCyberSportAllEventsCount } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useCyberSportCategories: jest.fn()
}));

describe('useCyberSportAllEventsCount', () => {
  it('returns the total event count when categories are provided', () => {
    (useCyberSportCategories as jest.Mock).mockReturnValue([
      { eventCount: 5 },
      { eventCount: 10 },
      { eventCount: 15 }
    ]);

    const { result } = renderHook(() => useCyberSportAllEventsCount());

    expect(result.current).toBe(30);
  });

  it('returns 0 when categories are empty', () => {
    (useCyberSportCategories as jest.Mock).mockReturnValue([]);

    const { result } = renderHook(() => useCyberSportAllEventsCount());

    expect(result.current).toBe(0);
  });
});
