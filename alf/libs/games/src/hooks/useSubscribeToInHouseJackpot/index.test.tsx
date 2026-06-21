import { act, render } from '@testing-library/react';
import {
  socketSend,
  socketSubscribe,
  socketUnsubscribe
} from '@namespace/socket';
import { useUserStore } from '@namespace/user/src/store';
import { inHouseJackpotsActions } from '../../jackpotsStore';
import {
  useSubscribeToInHouseJackpot,
  UseSubscribeToInHouseJackpotConfigArgType
} from '.';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useMemo: jest.fn((fn) => fn()),
  useCallback: jest.fn((fn) => fn)
}));

jest.mock('@namespace/socket', () => ({
  socketSend: jest.fn(),
  socketSubscribe: jest.fn(),
  socketUnsubscribe: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn((data) => data)
}));

jest.mock('../../jackpotsStore', () => ({
  inHouseJackpotsActions: {
    SET_IN_HOUSE_JACKPOTS: jest.fn(),
    SET_IN_HOUSE_JACKPOT_WIN: jest.fn()
  }
}));

const mockUser = {
  activeWallet: { currency: 'usd' },
  defaultCurrency: 'eur'
};

describe('useSubscribeToInHouseJackpot', () => {
  beforeEach(() => {
    useUserStore.setState(mockUser);
  });

  const TestComponent = ({
    show,
    options = {}
  }: {
    show: boolean;
    options?: UseSubscribeToInHouseJackpotConfigArgType;
  }) => {
    useSubscribeToInHouseJackpot(show, options);
    return null;
  };

  it('subscribes to both jackpots and wins, triggers actions', async () => {
    const jackpotData = { some: 'jackpotData' };
    const winData = { some: 'winData' };

    (socketSend as jest.Mock).mockResolvedValueOnce({ data: jackpotData });

    const subscribeCallbackMap: Record<string, (data: unknown) => void> = {};
    (socketSubscribe as jest.Mock).mockImplementation(({ name, callback }) => {
      subscribeCallbackMap[name] = callback;
    });

    render(<TestComponent show={true} />);
    await act(async () => {});

    subscribeCallbackMap.jackpot_wins?.({ data: winData });
    expect(
      inHouseJackpotsActions.SET_IN_HOUSE_JACKPOT_WIN
    ).toHaveBeenCalledWith(winData);

    subscribeCallbackMap.jackpots_update?.({ data: jackpotData });
    expect(inHouseJackpotsActions.SET_IN_HOUSE_JACKPOTS).toHaveBeenCalledWith(
      jackpotData,
      'USD'
    );
  });

  it('unsubscribes on cleanup', async () => {
    (socketSend as jest.Mock).mockResolvedValueOnce({ data: {} });

    const { unmount } = render(<TestComponent show={true} />);
    await act(async () => {});
    unmount();

    expect(socketUnsubscribe).toHaveBeenCalledWith('jackpot_wins');
    expect(socketUnsubscribe).toHaveBeenCalledWith('jackpots_update');
    expect(socketSend).toHaveBeenCalledWith({
      cmd: 'unsubscribe_jackpot_updates'
    });
  });

  it('does not subscribe if showInhouseJackpot is false', async () => {
    render(<TestComponent show={false} />);
    await act(async () => {});
    expect(socketSubscribe).not.toHaveBeenCalled();
    expect(socketSend).not.toHaveBeenCalled();
  });

  it('respects disableJackpotsUpdate and disableJackpotsWins', async () => {
    render(
      <TestComponent
        show={true}
        options={{ disableJackpotsUpdate: true, disableJackpotsWins: true }}
      />
    );
    await act(async () => {});
    expect(socketSubscribe).not.toHaveBeenCalled();
    expect(socketSend).not.toHaveBeenCalled();
  });
});
