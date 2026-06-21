import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { BetItemLinked } from './index';

jest.mock('@alf/uikit', () => ({
  EventGroupLabel: () => <div />,
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/sports', () => ({
  MARKET_TEMPLATE_IDS_LIST: [],
  SPORT_IDS: { BONUS: 'BONUS', CYBERSPORT: 85 }
}));

jest.mock('@namespace/common', () => ({
  useOutcomeCalculation: () => () => null
}));

jest.mock('@namespace/cms', () => ({
  useSportsSettings: jest.fn(() => ({}))
}));

jest.mock('../../../utils/convertOutcomeName', () => ({
  convertOutcomeName: jest.fn((name) => name)
}));
jest.mock('../../../utils/convertOutcome', () => ({
  convertOutcome: jest.fn((coef) => coef)
}));

jest.mock('../../BetName', () => ({
  BetName: () => <div data-testid="bet-name" />
}));
jest.mock('../../BetEventTime', () => ({
  BetEventTime: () => <div data-testid="bet-event-time" />
}));
jest.mock('../../StatusIcon', () => ({
  StatusIcon: () => <div data-testid="status-icon" />
}));
jest.mock('../../DeadHeatDisplay', () => ({
  DeadHeatDisplay: () => <div data-testid="dead-heat-display" />
}));
jest.mock('@namespace/icons2', () => ({
  SportIcon: () => <div data-testid="sport-icon" />
}));

describe('libs/bets/src/common/BetItem/BetItemLinked', () => {
  it('should render for "isBonus" true', () => {
    const { container } = render(<BetItemLinked isBonus={true} />);
    expect(container).toMatchSnapshot();
  });

  it('should render for "isBonus" false', () => {
    const { container } = render(<BetItemLinked isBonus={false} />);
    expect(container).toMatchSnapshot();
  });
});
