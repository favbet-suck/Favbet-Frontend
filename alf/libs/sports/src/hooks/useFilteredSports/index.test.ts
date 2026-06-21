import { renderHook } from '@testing-library/react';
import { useComponentConfig } from '@namespace/cms';
import { useSportsbookStore } from '../../store';
import { useFilteredSports } from './index';

jest.mock('../../store', () => ({
  useSportsbookStore: jest.fn()
}));
jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn()
}));

describe('useFilteredSports', () => {
  it('should return an empty array if no sports exist for the given serviceId', () => {
    (useSportsbookStore as unknown as jest.Mock).mockReturnValue({});
    (useComponentConfig as jest.Mock).mockReturnValue({ sportIds: [] });

    const { result } = renderHook(() => useFilteredSports(1));
    expect(result.current).toEqual([]);
  });

  it('should return all sports for the given serviceId when no sportIds are specified', () => {
    const mockSports = {
      1: [
        { sportId: 101, name: 'Football' },
        { sportId: 102, name: 'Basketball' }
      ]
    };

    (useSportsbookStore as unknown as jest.Mock).mockReturnValue(mockSports);
    (useComponentConfig as jest.Mock).mockReturnValue({ sportIds: [] });

    const { result } = renderHook(() => useFilteredSports(1));
    expect(result.current).toEqual(mockSports[1]);
  });

  it('should return filtered sports matching the specified sportIds', () => {
    const mockSports = {
      1: [
        { sportId: 101, name: 'Football' },
        { sportId: 102, name: 'Basketball' }
      ]
    };

    (useSportsbookStore as unknown as jest.Mock).mockReturnValue(mockSports);
    (useComponentConfig as jest.Mock).mockReturnValue({ sportIds: [101] });

    const { result } = renderHook(() => useFilteredSports(1));
    expect(result.current).toEqual([{ sportId: 101, name: 'Football' }]);
  });

  it('should return an empty array when no sports match the specified sportIds', () => {
    const mockSports = {
      1: [
        { sportId: 101, name: 'Football' },
        { sportId: 102, name: 'Basketball' }
      ]
    };

    (useSportsbookStore as unknown as jest.Mock).mockReturnValue(mockSports);
    (useComponentConfig as jest.Mock).mockReturnValue({ sportIds: [103] });

    const { result } = renderHook(() => useFilteredSports(1));
    expect(result.current).toEqual([]);
  });
});
