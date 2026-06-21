import {
  namesCategories1,
  namesCategories2,
  sportsEventName1,
  sportsEventName2,
  sportsEvents1,
  sportsEvents2,
  sportsTournamentName1,
  sportsTournamentName2
} from '../../mocks';
import {
  mappedSportsNames,
  mappedTournamentsNames,
  processEvents,
  sortDataCategories
} from '.';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn(),
  LINE_VIEW_TYPES: jest.fn().mockReturnValue({}),
  formatTournamentTitle: jest.fn().mockReturnValue('USA \n \nUWS. Women\n')
}));

jest.mock('@namespace/user', () => ({
  CoefTypeProvider: jest.fn()
}));

describe('results/normalize', () => {
  it('mappedSportsNames', () => {
    expect(mappedSportsNames(sportsEventName1)).toMatchObject(sportsEventName2);
  });

  it('mappedTournamentsNames', () => {
    expect(mappedTournamentsNames(sportsTournamentName1)).toMatchObject(
      sportsTournamentName2
    );
  });

  it('processEvents', () => {
    expect(processEvents(sportsEvents1)).toMatchObject(sportsEvents2);
  });

  it('sortDataCategories', () => {
    expect(sortDataCategories(namesCategories1)).toMatchObject(
      namesCategories2
    );
  });
});
