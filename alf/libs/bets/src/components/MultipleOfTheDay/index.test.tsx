import { ReactNode } from 'react';
import { render, waitFor } from '@testing-library/react';
import { useBetsStore } from '../../store';
import { MultipleOfTheDay } from './MultipleOfTheDay';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value),
    language: jest.fn()
  })
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

jest.mock('@namespace/betslip', () => ({
  getBetslipKey: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useOutcomeCalculation: () => () => <div />,
  lazyComponent: () => {}
}));

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn(),
  LOG_ACTIONS: {}
}));

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: () => <div />
}));

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn(() => ({}))
}));

jest.mock('@namespace/widget', () => ({
  ...jest.requireActual('@namespace/widget'),
  usePostMessage: jest.fn().mockReturnValue({ postMessage: jest.fn() })
}));

jest.mock('./components/Coefs', () => ({
  Coefs: () => <div />
}));
jest.mock('./components/Card', () => ({
  Card: () => <div />
}));
jest.mock('./components/EmptyState', () => ({
  EmptyState: () => <div data-testid="empty-state" />
}));

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');
  return {
    ...actual,
    betsActions: {
      ADD_EXPRESS: jest.fn(),
      FETCH_EXPRESS_DAY: jest.fn()
    }
  };
});

describe('libs/components/MultipleOfTheDay', () => {
  beforeEach(() => {
    useBetsStore.setState({
      expressDay: {
        coefs: {},
        data: {},
        ids: []
      }
    });
  });

  it('should render "EmptyState"', () => {
    const { getByTestId } = render(<MultipleOfTheDay />);
    const result = getByTestId('empty-state');
    expect(result).toBeInTheDocument();
  });

  it('should not render "EmptyState"', async () => {
    useBetsStore.setState({
      expressDay: {
        coefs: {
          randomId: 1
        },
        data: {
          randomId: {
            express_day_id: 'randomId',
            events: [{ outcome_id: 1, outcome_coef: 1 }]
          }
        },
        ids: ['randomId'],
        id: 'randomId'
      }
    });

    const { queryByTestId } = render(<MultipleOfTheDay />);
    await waitFor(() =>
      expect(queryByTestId('empty-state')).not.toBeInTheDocument()
    );
  });
});
