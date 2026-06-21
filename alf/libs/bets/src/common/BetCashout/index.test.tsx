import { render } from '@testing-library/react';
import { useCashout } from '../../hooks/useCashout';
import { BetCashout } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [undefined, { FETCH_BET_DETAILS: jest.fn() }])
}));

jest.mock('@alf/uikit', () => ({
  AText: () => null,
  Box: () => <div data-testid="box" />,
  Button: () => <div data-testid="button" />
}));

jest.mock('@namespace/common', () => ({
  Amount: () => <div data-testid="amount" />,
  lazyComponent: () => {}
}));

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn()),
  LOG_ACTIONS: {}
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({})),
  useOtherSettings: jest.fn(() => ({}))
}));

jest.mock('./components/Confirm', () => () => <div data-testid="confirm" />);

jest.mock('../../hooks/useCashout', () => ({
  useCashout: jest.fn(() => ({
    amount: '',
    isConfirm: false,
    isProcessing: false,
    onConfirm: jest.fn(),
    onCancel: jest.fn(),
    onProcessCashout: jest.fn()
  }))
}));

jest.mock('../../store', () => ({
  betsActions: {}
}));

describe('libs/bets/common/BetCashout', () => {
  it('should render null', () => {
    const { container } = render(<BetCashout betCard={{ cardId: '123' }} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('should render Confirm', () => {
    (useCashout as jest.Mock).mockImplementation(() => ({
      amount: '1',
      isConfirm: false,
      isProcessing: false,
      onConfirm: jest.fn(),
      onCancel: jest.fn(),
      onProcessCashout: jest.fn()
    }));

    const { getByTestId } = render(<BetCashout betCard={{ cardId: '123' }} />);
    const result = getByTestId('box');

    expect(result).toBeInTheDocument();
  });
});
