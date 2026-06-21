import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useSearchParams } from '@namespace/router';
import { socketSubscribe } from '@namespace/socket';
import { useUserStore } from '@namespace/user/src/store';
import { bonusesActions, useWagerBonuses } from '../../store';
import { BsSocketWagerBonusType } from '../../types';
import WagerBonuses from './WagerBonuses';

// Mock external dependencies
jest.mock('@namespace/socket', () => ({
  socketSubscribe: jest.fn(),
  socketUnsubscribe: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn(() => ({ playMode: '' }))
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({ isPreWagerBonusesEnabled: false }))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ onClick, name }: { onClick?: () => void; name?: string }) => (
    <div data-testid="expand-icon" onClick={onClick} data-name={name}>
      Mock Icon
    </div>
  )
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children?: React.ReactNode }) => (
    <div data-testid="box">{children}</div>
  )
}));

jest.mock('./WagerBonus', () => ({
  WagerBonus: ({ bonus }: { bonus?: { name?: string } }) => (
    <div data-testid="wager-bonus">WagerBonus: {bonus?.name}</div>
  )
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn(),
    UPDATE_BS_WAGERING_BONUS: jest.fn()
  },
  useWagerBonuses: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [
    {
      id: 'user123',
      activeWallet: { currency: 'USD' }
    }
  ])
}));

// Mock data
const mockWagerBonus = {
  campaignId: 123,
  name: 'Test Wager Bonus',
  outputBetTotal: 50,
  outputMaxTotal: 100,
  wageredPercent: 50,
  bonusCurrency: 'USD',
  maxBonusAmount: 100,
  status: 'wagering' as const
};

const secondMockWagerBonus = {
  campaignId: 456,
  name: 'Second Test Wager Bonus',
  outputBetTotal: 75,
  outputMaxTotal: 200,
  wageredPercent: 37.5,
  bonusCurrency: 'USD',
  maxBonusAmount: 100,
  status: 'wagering' as const
};

describe('bonuses/src/components/WagerBonuses', () => {
  const mockSocketSubscribe = jest.mocked(socketSubscribe);
  const mockUseWagerBonuses = jest.mocked(useWagerBonuses);
  const mockFetchWagerBonuses = jest.mocked(bonusesActions.FETCH_WAGER_BONUSES);
  const mockUpdateBsWageringBonus = jest.mocked(
    bonusesActions.UPDATE_BS_WAGERING_BONUS
  );

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseWagerBonuses.mockReturnValue([]);

    useUserStore.setState({
      id: 123,
      activeWallet: { currency: 'USD' }
    });
  });

  describe('Basic Rendering', () => {
    it('should not render when there are no wager bonuses', () => {
      mockUseWagerBonuses.mockReturnValue([]);

      const { container } = render(<WagerBonuses />);

      expect(container.firstChild).toBeNull();
    });

    it('should render when there are valid wager bonuses', () => {
      mockUseWagerBonuses.mockReturnValue([mockWagerBonus]);

      const { getByTestId } = render(<WagerBonuses />);

      expect(getByTestId('wager-bonus')).toBeInTheDocument();
      expect(getByTestId('wager-bonus')).toHaveTextContent('Test Wager Bonus');
    });

    it('should show expand icon when there are multiple bonuses', () => {
      mockUseWagerBonuses.mockReturnValue([
        mockWagerBonus,
        secondMockWagerBonus
      ]);

      const { getByTestId, getAllByTestId } = render(<WagerBonuses />);

      expect(getAllByTestId('wager-bonus')).toHaveLength(1); // Only first bonus initially
      expect(getByTestId('expand-icon')).toBeInTheDocument();
    });
  });

  describe('Expand/Collapse Functionality', () => {
    it('should show all bonuses when expand icon is clicked', () => {
      mockUseWagerBonuses.mockReturnValue([
        mockWagerBonus,
        secondMockWagerBonus
      ]);

      const { getAllByTestId, getByTestId } = render(<WagerBonuses />);

      // Initially shows only 1 bonus
      expect(getAllByTestId('wager-bonus')).toHaveLength(1);

      // Click expand
      fireEvent.click(getByTestId('expand-icon'));

      // Now shows all bonuses
      expect(getAllByTestId('wager-bonus')).toHaveLength(2);
    });

    it('should toggle icon name when expanding/collapsing', () => {
      mockUseWagerBonuses.mockReturnValue([
        mockWagerBonus,
        secondMockWagerBonus
      ]);

      const { getByTestId } = render(<WagerBonuses />);

      const expandIcon = getByTestId('expand-icon');

      // Initially shows expand icon
      expect(expandIcon).toHaveAttribute(
        'data-name',
        'icons/general/nav/expand'
      );

      // Click to expand
      fireEvent.click(expandIcon);
      expect(expandIcon).toHaveAttribute(
        'data-name',
        'icons/general/nav/collapse'
      );
    });
  });

  describe('Data Fetching', () => {
    it('should call FETCH_WAGER_BONUSES when component mounts', () => {
      mockUseWagerBonuses.mockReturnValue([mockWagerBonus]);

      render(<WagerBonuses />);

      expect(mockFetchWagerBonuses).toHaveBeenCalledWith({
        isPreWagerBonusesEnabled: false
      });
    });

    it('should not call FETCH_WAGER_BONUSES when isNeedLoad is false', () => {
      mockUseWagerBonuses.mockReturnValue([mockWagerBonus]);

      render(<WagerBonuses isNeedLoad={false} />);

      expect(mockFetchWagerBonuses).not.toHaveBeenCalled();
    });
  });

  describe('Socket Subscription', () => {
    it('should subscribe to socket when not in play mode', () => {
      const mockUseSearchParams = jest.mocked(useSearchParams);
      mockUseSearchParams.mockReturnValue({ playMode: '' });
      mockUseWagerBonuses.mockReturnValue([mockWagerBonus]);

      render(<WagerBonuses />);

      expect(mockSocketSubscribe).toHaveBeenCalledWith({
        name: 'bonusSystemWageringProgress',
        types: ['bonusSystemWageringProgress'],
        callback: expect.any(Function)
      });
    });

    it('should not subscribe to socket when in play mode', () => {
      const mockUseSearchParams = jest.mocked(useSearchParams);
      mockUseSearchParams.mockReturnValue({ playMode: 'demo' });
      mockUseWagerBonuses.mockReturnValue([mockWagerBonus]);

      render(<WagerBonuses />);

      expect(mockSocketSubscribe).not.toHaveBeenCalled();
    });

    it('should handle socket messages correctly', () => {
      const mockUseSearchParams = jest.mocked(useSearchParams);
      mockUseSearchParams.mockReturnValue({ playMode: '' });
      mockUseWagerBonuses.mockReturnValue([mockWagerBonus]);

      render(<WagerBonuses />);

      // Get the callback function that was passed to socketSubscribe
      const subscribeCall = mockSocketSubscribe.mock.calls[0][0];
      const socketCallback = subscribeCall.callback;

      // Simulate socket message
      const mockSocketData: BsSocketWagerBonusType = {
        bonusTemplateId: 'template123',
        bonusId: '123',
        wageredAmount: '75',
        amountForWager: '150',
        wageredPercent: 50,
        currency: 'USD'
      };

      socketCallback({ data: mockSocketData });

      expect(mockUpdateBsWageringBonus).toHaveBeenCalledWith({
        bonusData: mockSocketData
      });
    });
  });
});
