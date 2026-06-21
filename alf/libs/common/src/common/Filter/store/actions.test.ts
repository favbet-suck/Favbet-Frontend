import type { BaseStore } from '@namespace/helpers-store';
import { countChanges, hasChanges } from '../utils';
import { actionsCreator } from './actions';
import type { FiltersState } from './types';

jest.mock('../utils', () => ({
  countChanges: jest.fn(),
  hasChanges: jest.fn()
}));

describe('Filter/store/actions', () => {
  const mockSetState = jest.fn();
  const actions = actionsCreator({
    setState: mockSetState
  } as unknown as BaseStore<FiltersState>);

  afterEach(() => {
    jest.clearAllMocks();
    mockSetState.mockReset();
  });

  describe('CHANGE_FILTER', () => {
    it('should merge new data with currentFilterData', () => {
      const currentFilterData = { key2: 'value2' };
      mockSetState.mockImplementation((updater) =>
        updater({ currentFilterData })
      );

      const newData = { key1: 'value1' };
      actions.CHANGE_FILTER(newData);

      expect(mockSetState).toHaveReturnedWith({
        currentFilterData: { key1: 'value1', key2: 'value2' }
      });
    });

    it('should override values in currentFilterData with new data', () => {
      const currentFilterData = { key1: 'oldValue', key2: 'value2' };
      mockSetState.mockImplementation((updater) =>
        updater({ currentFilterData })
      );

      const newData = { key1: 'newValue' };
      actions.CHANGE_FILTER(newData);

      expect(mockSetState).toHaveReturnedWith({
        currentFilterData: { key1: 'newValue', key2: 'value2' }
      });
    });
  });

  describe('APPLY_FILTER', () => {
    it('should set appliedFilterData to currentFilterData fro mstate', () => {
      const currentFilterData = { key1: 'oldValue', key2: 'value2' };
      const appliedFilterData = { key1: 'value1' };
      mockSetState.mockImplementation((updater) =>
        updater({ appliedFilterData, currentFilterData })
      );

      actions.APPLY_FILTER();

      expect(mockSetState).toHaveReturnedWith({
        appliedFilterData: currentFilterData
      });
    });
  });

  describe('COUNT_CHANGES', () => {
    const currentFilterData = { key1: 'currentValue' };
    const initialFilterData = { key1: 'initialValue' };
    const appliedFilterData = { key1: 'appliedValue' };

    it('should call countChanges with current and initial filter data', () => {
      actions.COUNT_CHANGES(currentFilterData, initialFilterData, {});

      expect(countChanges).toHaveBeenCalledWith(
        currentFilterData,
        initialFilterData
      );
    });

    it('should call hasChanges with current and applied filter data if forceHasChanges is not true', () => {
      actions.COUNT_CHANGES(
        currentFilterData,
        initialFilterData,
        appliedFilterData
      );

      expect(hasChanges).toHaveBeenCalledWith(
        currentFilterData,
        appliedFilterData
      );
    });

    it('should not call hasChanges if forceHasChanges is true', () => {
      actions.COUNT_CHANGES(
        currentFilterData,
        initialFilterData,
        appliedFilterData,
        true
      );

      expect(hasChanges).not.toHaveBeenCalled();
    });

    it('should set data about changes to store', () => {
      (countChanges as jest.Mock).mockReturnValueOnce(3);
      (hasChanges as jest.Mock).mockReturnValueOnce(true);

      actions.COUNT_CHANGES(
        currentFilterData,
        initialFilterData,
        appliedFilterData
      );

      expect(mockSetState).toHaveBeenCalledWith({
        changesCountFromInitial: 3,
        isChangedSinceApplied: true
      });
    });

    it('should set isChangedSinceApplied to true if forceHasChanges is true', () => {
      (countChanges as jest.Mock).mockReturnValueOnce(0);
      (hasChanges as jest.Mock).mockReturnValueOnce(false);

      actions.COUNT_CHANGES(
        currentFilterData,
        initialFilterData,
        appliedFilterData,
        true
      );

      expect(mockSetState).toHaveBeenCalledWith({
        changesCountFromInitial: 0,
        isChangedSinceApplied: true
      });
    });
  });
});
