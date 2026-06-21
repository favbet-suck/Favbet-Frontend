import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { BetItem } from './index';

jest.mock('@alf/uikit', () => ({
  EventGroupLabel: () => null,
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: () => <div data-testid="localized-link" />
}));

jest.mock('@namespace/sports', () => ({
  MARKET_TEMPLATE_IDS_LIST: [],
  SPORT_IDS: { BONUS: 'BONUS', CYBERSPORT: 85 },
  useEventLink: jest.fn(() => '/event-link')
}));

jest.mock('@namespace/virtual-sports', () => ({
  VIRTUAL_SPORT_IDS: []
}));

jest.mock('@namespace/widget', () => ({
  IS_WIDGET: false,
  POST_MESSAGE_TYPES: { SHOW_BETSLIP_INFO_BOX: 'SHOW_BETSLIP_INFO_BOX' },
  usePostMessage: jest.fn(() => ({ postMessage: jest.fn() }))
}));

jest.mock('@namespace/cms', () => ({
  useSportsSettings: jest.fn(() => ({}))
}));

jest.mock('@namespace/common', () => ({
  useOutcomeCalculation: () => () => null
}));

jest.mock('../../utils/convertOutcomeName', () => ({
  convertOutcomeName: jest.fn((name) => name)
}));
jest.mock('../../utils/convertOutcome', () => ({
  convertOutcome: jest.fn((coef) => coef)
}));

jest.mock('../BetName', () => ({
  BetName: () => <div data-testid="bet-name" />
}));
jest.mock('../StatusIcon', () => ({
  StatusIcon: () => <div data-testid="status-icon" />
}));
jest.mock('./BetItemLinked', () => ({
  BetItemLinked: () => <div data-testid="bet-item-linked" />
}));

describe('libs/bets/common/BetItem', () => {
  it('should render BetItemLinked content', () => {
    const { getByTestId } = render(<BetItem hasLink={false} sportId={1} />);
    const result = getByTestId('bet-item-linked');

    expect(result).toBeInTheDocument();
  });

  it('should render LocalizedLink content', () => {
    const { getByTestId } = render(<BetItem hasLink={true} />);
    const result = getByTestId('localized-link');

    expect(result).toBeInTheDocument();
  });
});
