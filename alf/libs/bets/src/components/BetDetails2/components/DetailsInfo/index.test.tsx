import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { BetDetailsInfo } from './index';

jest.mock('@alf/uikit', () => ({
  AText: () => null,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/common', () => ({
  TextCopy: () => null,
  useGetFormattedAmount: jest.fn(() => () => {}),
  useOutcomeCalculation: () => () => null,
  useGetCurrencySymbol: jest.fn(() => (value: string) => value)
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn().mockReturnValue({})
}));

jest.mock('../../../../utils/getMultiSystemVariants', () => jest.fn());
jest.mock('../../../../utils/getTotalOdds', () => jest.fn());
jest.mock('../../../../utils/formatType', () => jest.fn());
jest.mock('../../../../common/BetCashout', () => ({
  BetCashout: () => <div />
}));

jest.mock('./components/ExpandedTaxes', () => ({
  __esModule: true,
  ExpandedTaxes: () => <div />
}));

jest.mock('../DetailsInfoBlock/components/ResultIcon', () => ({
  __esModule: true,
  ResultIcon: () => <div />
}));
jest.mock('./components/Combinations', () => ({
  __esModule: true,
  Combinations: () => <div />
}));

jest.mock('../../../../common/DeadHeatDisplay', () => ({
  DeadHeatDisplay: () => <div />
}));

jest.mock('../../../ShareBet', () => ({
  __esModule: true,
  ShareBet: () => <div />
}));

const translateToTestIdsMap = {
  'bets.betsDetails.info.odd': 'single-cell',
  'bets.betsDetails.info.totalOdds': 'multiple-cell'
} as Record<string, string>;

jest.mock('@namespace/i18n', () => {
  return {
    useI18n: jest.fn().mockReturnValue({
      t: jest.fn((value) => value),
      f: {
        getFormats: () => ({}),
        getDateTime: () => ({
          toFormat: () => '2023-01-01'
        })
      },
      c: { formatCurrency: (value: number) => String(value) }
    })
  };
});

jest.mock('./components/Cell', () => ({
  __esModule: true,
  Cell: ({ header }: { header: string }) => (
    <div data-testid={translateToTestIdsMap[header] ?? undefined} />
  )
}));

describe('libs/bets/src/components/BetDetails2/components/DetailsInfo', () => {
  it('should render "single" cell', () => {
    const bet = {
      cardcontainerCcType: 1,
      eventsCount: 0,
      expressEventsCount: 0,
      cardDt: 0,
      cardResult: '',
      cardCurrency: '',
      secondChanceCandidate: true,
      riskFree: false
    };
    const { getByTestId } = render(<BetDetailsInfo bet={bet} />);
    const result = getByTestId('single-cell');

    expect(result).toBeInTheDocument();
  });

  it('should render "multiple" cell', () => {
    const bet = {
      cardcontainerCcType: 2,
      eventsCount: 0,
      expressEventsCount: 0,
      cardDt: 0,
      cardResult: '',
      cardCurrency: '',
      secondChanceCandidate: true,
      riskFree: false
    };
    const { getByTestId } = render(<BetDetailsInfo bet={bet} />);
    const result = getByTestId('multiple-cell');

    expect(result).toBeInTheDocument();
  });
});
