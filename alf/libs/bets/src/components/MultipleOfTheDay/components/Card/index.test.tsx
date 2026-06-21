import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Card } from './index';

jest.mock('@namespace/sports', () => ({
  SPORT_IDS: {
    BONUS: 'BONUS'
  }
}));

jest.mock('@namespace/cms', () => ({
  useSportsSettings: jest.fn(() => ({}))
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    f: {
      getDateTime: () => ({ toFormat: () => '' })
    }
  })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => null
}));

jest.mock('@namespace/common', () => ({
  formatTournamentTitle: ({
    categoryName,
    tournamentName,
    sportId
  }: {
    categoryName: string;
    tournamentName: string;
    sportId: string | number;
  }) => `${categoryName}-${tournamentName}-${sportId}`,
  useOutcomeCalculation: () => () => null
}));

describe('libs/components/MultipleOfTheDay/Card', () => {
  it('should render tournamentTitle', () => {
    const categoryName = 'random-category-name';
    const tournamentName = 'random-tournament-name';
    const sportId = 'random-sport-id';
    const tournamentTitle = `${categoryName}-${tournamentName}-${sportId}`;
    const { getByText } = render(
      <Card
        category_name={categoryName}
        tournament_name={tournamentName}
        sport_id={sportId}
      />
    );
    const result = getByText(tournamentTitle);

    expect(result).toBeInTheDocument();
  });

  it('should not render tournamentTitle', () => {
    const categoryName = 'random-category-name';
    const tournamentName = 'random-tournament-name';
    const sportId = 'random-sport-id';
    const tournamentTitle = `${categoryName}-${tournamentName}-${sportId}`;
    const { queryByText } = render(
      <Card
        category_name={categoryName}
        tournament_name={tournamentName}
        sport_id={sportId}
        isBonus={true}
      />
    );
    const result = queryByText(tournamentTitle);

    expect(result).not.toBeInTheDocument();
  });
});
