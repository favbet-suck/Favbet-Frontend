import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { BetEventDetails } from './index';

jest.mock('@namespace/bets', () => ({
  BET_TYPES: {
    MULTI_SYSTEM: 'MULTI_SYSTEM',
    SYSTEM: 'SYSTEM'
  }
}));

jest.mock('@namespace/common', () => ({
  VERMANTIA_SPORT_ID: {}
}));

jest.mock('@namespace/i18n', () => {
  const f = {
    getDateTime: jest.fn(),
    toFormat: jest.fn(),
    getFormats: jest.fn(() => ({
      BETS_HISTORY_DATE: 'dd.MM.yyyy | HH:mm'
    }))
  };

  return {
    useI18n: jest.fn().mockReturnValue({
      f,
      t: jest.fn((value) => value)
    })
  };
});

jest.mock('@alf/uikit', () => ({
  AText: () => null,
  Box: ({ children }: { children: ReactNode }) => <>{children}</>
}));

describe('libs/bets/BetDetails/EventDetails', () => {
  it('should render table fix', () => {
    const { getByText } = render(<BetEventDetails fixed={true} cardType={4} />);
    const result = getByText('bets.betsDetails.table.fix');

    expect(result).toBeInTheDocument();
  });
});
