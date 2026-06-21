import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { BetDetailsInfo } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    f: {
      getFormats: () => ({
        BETS_HISTORY_DATE: 'BETS_HISTORY_DATE',
        BETS_HISTORY_TIME: 'BETS_HISTORY_TIME'
      }),
      getDateTime: () => ({
        format: () => '',
        toFormat: () => ''
      })
    },
    t: (key: string) => key,
    c: { formatCurrency: (value: number) => String(value) }
  }),
  useLocation: jest.fn(() => ({ search: '' }))
}));

jest.mock('@alf/uikit', () => ({
  AText: () => null,
  Box: ({ children }: { children: ReactNode }) => <>{children}</>
}));

jest.mock('@namespace/common', () => ({
  useOutcomeCalculation: () => () => null,
  useGetCurrencySymbol: jest.fn(() => (value: string) => value)
}));

jest.mock('../../../../common/BetCashout', () => () => null);

jest.mock('./components/ExpandedTaxes', () => ({
  __esModule: true,
  ExpandedTaxes: jest.fn(() => <div data-testid="expanded-taxes" />)
}));

jest.mock('./components/ExpandedMultiSystem', () => () => null);

describe('libs/bets/BetDetails/BetDetailsInfo', () => {
  it('should render ExpandedTaxes', () => {
    const { getByTestId } = render(
      <BetDetailsInfo isShowDetailedTaxDropdown={true} bet={{}} />
    );
    const { ExpandedTaxes } = jest.requireMock('./components/ExpandedTaxes');
    const result = getByTestId('expanded-taxes');

    expect(result).toBeInTheDocument();
    expect(ExpandedTaxes).toHaveBeenCalled();
  });

  it('should not render ExpandedTaxes', () => {
    const { queryByTestId } = render(
      <BetDetailsInfo isShowDetailedTaxDropdown={false} bet={{}} />
    );
    const result = queryByTestId('expanded-taxes');

    expect(result).not.toBeInTheDocument();
  });
});
