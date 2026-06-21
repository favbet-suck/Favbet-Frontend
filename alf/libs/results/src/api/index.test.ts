import {
  categoriesName,
  sportsEvents,
  sportsName,
  tournamentsName
} from '../mocks';
import {
  getCategoriesNames,
  getSportsEventResults,
  getSportsNames,
  getTournamentsNames
} from './index';

describe('results/api', () => {
  it('getSportsEventResults should return events', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce(sportsEvents);

    const result = await getSportsEventResults({
      date: '2025-04-12',
      id: 21312,
      page: 1,
      categoryId: 35322,
      tournamentId: 432423,
      tzDiff: 23123
    });

    expect(result.events).toEqual(sportsEvents.events);
  });

  it('getSportsNames should return events', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce(sportsName);

    const result = await getSportsNames({ date: '2021-04-12', tzDiff: 23123 });

    expect(result.filterSports).toEqual(sportsName.filterSports);
  });

  it('getCategoriesNames should return events', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce(categoriesName);

    const result = await getCategoriesNames({
      date: '2025-04-12',
      tzDiff: 3213,
      sportId: 1
    });

    expect(result).toEqual(categoriesName);
  });

  it('getTournamentsNames should return events', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce(tournamentsName);

    const result = await getTournamentsNames({
      date: '2025-04-12',
      tzDiff: 123123,
      categoryId: 1
    });

    expect(result).toEqual(tournamentsName);
  });
});
