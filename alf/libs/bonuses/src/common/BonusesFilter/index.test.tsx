import { render } from '@testing-library/react';
import { Filter } from '@namespace/common';
import {
  ALL_HISTORY_STATUSES,
  ALL_LIST_STATUSES,
  BET_INSURANCE_BONUS,
  BONUSES_HISTORY_STATUSES_OPTIONS,
  BONUSES_LIST_STATUSES_OPTIONS,
  FREE_SPIN_BONUS,
  FUNDS_BONUS
} from './constants';
import { BonusesFilter } from './index';

jest.mock('@namespace/common', () => ({
  Filter: jest.fn(() => <div data-testid="filter-component" />)
}));

describe('BonusesFilter', () => {
  const mockFilter = Filter as jest.Mock;
  const mockOnFilterSet = jest.fn();

  const defaultProps = {
    onFilterSet: mockOnFilterSet
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render Filter component', () => {
    render(<BonusesFilter {...defaultProps} />);

    expect(mockFilter).toHaveBeenCalled();
  });

  it('should pass correct filterConfig for regular filter', () => {
    render(<BonusesFilter {...defaultProps} isHistoryFilter={false} />);

    expect(mockFilter).toHaveBeenCalledWith(
      expect.objectContaining({
        filterConfig: [
          {
            label: 'web.personaloffice.bonuses.filter.type',
            key: 'bonusType',
            options: [
              {
                value: 'all',
                label: 'web.personaloffice.bonuses.filter.all.type'
              },
              {
                value: FUNDS_BONUS,
                label: 'web.personaloffice.bonuses.filter.funds'
              },
              {
                value: FREE_SPIN_BONUS,
                label: 'web.personaloffice.bonuses.filter.freespins'
              },
              {
                value: BET_INSURANCE_BONUS,
                label: 'web.personaloffice.bonuses.filter.betinsurances'
              }
            ]
          },
          {
            label: 'web.personaloffice.bonuses.filter.status',
            key: 'bonusStatus',
            options: BONUSES_LIST_STATUSES_OPTIONS
          }
        ]
      }),
      undefined
    );
  });

  it('should pass correct filterConfig for history filter', () => {
    render(<BonusesFilter {...defaultProps} isHistoryFilter={true} />);

    expect(mockFilter).toHaveBeenCalledWith(
      expect.objectContaining({
        filterConfig: expect.arrayContaining([
          expect.objectContaining({
            label: 'web.personaloffice.bonuses.filter.status',
            key: 'bonusStatus',
            options: BONUSES_HISTORY_STATUSES_OPTIONS
          })
        ])
      }),
      undefined
    );
  });

  it('should pass custom classNames to Filter', () => {
    render(<BonusesFilter {...defaultProps} />);

    expect(mockFilter).toHaveBeenCalledWith(
      expect.objectContaining({
        classNames: {
          filterButtonClassName: expect.any(String)
        }
      }),
      undefined
    );
  });

  describe('onSet callback logic', () => {
    let onSetCallback: (args: {
      bonusType: string;
      bonusStatus: string;
    }) => void;

    beforeEach(() => {
      render(<BonusesFilter {...defaultProps} />);
      onSetCallback = mockFilter.mock.calls[0][0].onSet;
    });

    it('should transform bonusType "all" to all bonus types', () => {
      onSetCallback({ bonusType: 'all', bonusStatus: 'new' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [FUNDS_BONUS, FREE_SPIN_BONUS, BET_INSURANCE_BONUS],
          bonusStatuses: ['new']
        })
      );
    });

    it('should keep specific bonusType as single item array', () => {
      onSetCallback({ bonusType: FUNDS_BONUS, bonusStatus: 'new' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [FUNDS_BONUS],
          bonusStatuses: ['new']
        })
      );
    });

    it('should transform bonusStatus "all" to ALL_LIST_STATUSES for regular filter', () => {
      onSetCallback({ bonusType: FUNDS_BONUS, bonusStatus: 'all' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [FUNDS_BONUS],
          bonusStatuses: ALL_LIST_STATUSES
        })
      );
    });

    it('should keep specific bonusStatus as single item array', () => {
      onSetCallback({ bonusType: FUNDS_BONUS, bonusStatus: 'new' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [FUNDS_BONUS],
          bonusStatuses: ['new']
        })
      );
    });

    it('should handle both "all" values together for regular filter', () => {
      onSetCallback({ bonusType: 'all', bonusStatus: 'all' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [FUNDS_BONUS, FREE_SPIN_BONUS, BET_INSURANCE_BONUS],
          bonusStatuses: ALL_LIST_STATUSES
        })
      );
    });
  });

  describe('history filter onSet callback', () => {
    let onSetCallback: (args: {
      bonusType: string;
      bonusStatus: string;
    }) => void;

    beforeEach(() => {
      render(<BonusesFilter {...defaultProps} isHistoryFilter={true} />);
      onSetCallback = mockFilter.mock.calls[0][0].onSet;
    });

    it('should transform bonusStatus "all" to ALL_HISTORY_STATUSES for history filter', () => {
      onSetCallback({ bonusType: FUNDS_BONUS, bonusStatus: 'all' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [FUNDS_BONUS],
          bonusStatuses: ALL_HISTORY_STATUSES
        })
      );
    });

    it('should handle both "all" values for history filter', () => {
      onSetCallback({ bonusType: 'all', bonusStatus: 'all' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [FUNDS_BONUS, FREE_SPIN_BONUS, BET_INSURANCE_BONUS],
          bonusStatuses: ALL_HISTORY_STATUSES
        })
      );
    });
  });

  describe('specific bonus type combinations', () => {
    let onSetCallback: (args: {
      bonusType: string;
      bonusStatus: string;
    }) => void;

    beforeEach(() => {
      render(<BonusesFilter {...defaultProps} />);
      onSetCallback = mockFilter.mock.calls[0][0].onSet;
    });

    it('should handle FREE_SPIN_BONUS type', () => {
      onSetCallback({ bonusType: FREE_SPIN_BONUS, bonusStatus: 'available' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [FREE_SPIN_BONUS],
          bonusStatuses: ['available']
        })
      );
    });

    it('should handle BET_INSURANCE_BONUS type', () => {
      onSetCallback({ bonusType: BET_INSURANCE_BONUS, bonusStatus: 'offer' });

      expect(mockOnFilterSet).toHaveBeenCalledWith(
        expect.objectContaining({
          bonusTypes: [BET_INSURANCE_BONUS],
          bonusStatuses: ['offer']
        })
      );
    });
  });

  it('should default isHistoryFilter to false when not provided', () => {
    render(<BonusesFilter onFilterSet={mockOnFilterSet} />);

    // Should use regular list statuses by default
    expect(mockFilter).toHaveBeenCalledWith(
      expect.objectContaining({
        filterConfig: expect.arrayContaining([
          expect.objectContaining({
            options: BONUSES_LIST_STATUSES_OPTIONS
          })
        ])
      }),
      undefined
    );
  });
});
