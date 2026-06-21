import { VERMANTIA_SPORT_ID } from '../../constants';
import { formatTournamentTitle } from './index';

describe('libs/common/utils/formatTournamentTitle', () => {
  it('renders category and tournament with separator', () => {
    const result = formatTournamentTitle({
      isShowCategoryName: true,
      isShowTournamentName: true,
      categoryName: 'Category',
      tournamentName: 'Tournament',
      sportId: 1,
      separator: '-'
    });

    expect(result).toBe('Category \n- \nTournament\n');
  });

  it('hides tournament name for Vermantia sport', () => {
    const result = formatTournamentTitle({
      isShowCategoryName: true,
      isShowTournamentName: true,
      categoryName: 'Category',
      tournamentName: 'Tournament',
      sportId: VERMANTIA_SPORT_ID,
      separator: '-'
    });

    expect(result).toBe('Category \n- \n\n');
  });

  it('hides category when disabled', () => {
    const result = formatTournamentTitle({
      isShowCategoryName: false,
      isShowTournamentName: true,
      categoryName: 'Category',
      tournamentName: 'Tournament',
      sportId: 2
    });

    expect(result).toBe('\n\nTournament\n');
  });
});
