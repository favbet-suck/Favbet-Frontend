import { render } from '@testing-library/react';
import GameSectionResult from './index';

jest.mock('react', () => {
  return {
    ...jest.requireActual('react')
  };
});

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  Button: () => <div data-testid="button" />
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({ t: jest.fn() }))
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn,
  useHistory: jest.fn(() => ({ push: jest.fn() }))
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({ casinoDetails: '' }))
}));

jest.mock('@namespace/common', () => ({
  NoData: () => <div data-testid="no-data" />
}));

jest.mock('./components/CasinoHeader', () => ({
  CasinoHeader: () => <div data-testid="casino-header" />
}));

jest.mock('./components/CasinoHistoryItem', () => ({
  CasinoHistoryItem: () => <div data-testid="casino-history-item" />
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/bets', () => ({
  betsActions: {
    RESET_CASINO_GAME_ROUNDS: jest.fn()
  }
}));

describe('libs/bets/CasinoHistory/GameSectionResult', () => {
  it('should render NoData component', () => {
    const { queryByTestId } = render(
      <GameSectionResult bets={[]} currentPage={1} />
    );
    const result = queryByTestId('no-data');

    expect(result).toBeInTheDocument();
  });

  it('should not render NoData component', () => {
    const { queryByTestId } = render(
      <GameSectionResult
        bets={[{ bets: [{ id: 1 }, { id: 2 }] }]}
        currentPage={2}
        format={[]}
        formatDate={() => {}}
      />
    );
    const result = queryByTestId('no-data');

    expect(result).not.toBeInTheDocument();
  });

  it('should render CasinoHeader component', () => {
    const { queryByTestId } = render(
      <GameSectionResult
        bets={[{ internalGameId: 11, bets: [{ id: 1 }, { id: 2 }] }]}
        currentPage={1}
        format={[]}
        formatDate={() => {}}
      />
    );
    const result = queryByTestId('casino-header');

    expect(result).toBeInTheDocument();
  });

  it('should render CasinoHistoryItem component', () => {
    const { getAllByTestId } = render(
      <GameSectionResult
        bets={[{ internalGameId: 11, bets: [{ id: 1 }, { id: 2 }] }]}
        currentPage={1}
        format={[]}
        formatDate={() => {}}
      />
    );
    const result = getAllByTestId('casino-history-item');

    expect(result).toHaveLength(2);
  });
});
