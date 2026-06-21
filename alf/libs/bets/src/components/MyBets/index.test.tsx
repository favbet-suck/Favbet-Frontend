import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { MyBets } from './MyBets';

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {},
  logAction: jest.fn(),
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn())
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({}))
}));

jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  LocalizedLink: () => <div />,
  useI18n: jest.fn().mockReturnValue({
    f: {
      getDateTime: jest.fn(() => ({
        minus: jest.fn(() => ({ toISODate: jest.fn() })),
        plus: jest.fn(() => ({ toISODate: jest.fn() }))
      }))
    },
    t: jest.fn()
  })
}));

jest.mock('@alf/uikit', () => ({
  Accordion: () => <div />,
  AText: () => <div />,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: () => <div data-testid="show-all" />,
  ICONS_LOCATIONS: {}
}));

jest.mock('./components/Bet', () => () => <div />);
jest.mock('./components/AccordionTitle', () => ({
  AccordionTitle: () => <div />
}));

describe('bets/components/MyBets', () => {
  it('should show "all-bets" button', () => {
    const config = { isShowGoToAllBetsButton: true };
    const { getByTestId } = render(<MyBets config={config} />);
    const result = getByTestId('show-all');

    expect(result).toBeInTheDocument();
  });
});
