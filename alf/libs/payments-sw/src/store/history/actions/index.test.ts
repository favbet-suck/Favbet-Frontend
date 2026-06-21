import {
  ADD_HISTORY,
  DATA_FETCHING,
  RESET_HISTORY,
  SET_DATA_TYPE,
  SET_FETCHING_ERROR,
  UPDATE_HISTORY
} from '../constants';
import {
  setAddHistoryAction,
  setDataTypeAction,
  setIsErrorAction,
  setIsFetchingAction,
  setResetHistoryAction,
  setUpdateHistoryAction
} from './index';

describe('Actions', () => {
  describe('setIsErrorAction', () => {
    it('should create an action to set fetching error', () => {
      const result = setIsErrorAction(true);

      expect(result).toEqual({
        type: SET_FETCHING_ERROR,
        payload: { isFetchingError: true }
      });
    });
  });

  describe('setIsFetchingAction', () => {
    it('should create an action to set fetching state', () => {
      const result = setIsFetchingAction(true);

      expect(result).toEqual({
        type: DATA_FETCHING,
        payload: { isFetching: true }
      });
    });
  });

  describe('setDataTypeAction', () => {
    it('should create an action to set data type', () => {
      const result = setDataTypeAction('deposit');

      expect(result).toEqual({
        type: SET_DATA_TYPE,
        payload: { dataType: 'deposit' }
      });
    });
  });

  describe('setAddHistoryAction', () => {
    it('should create an action to add history', () => {
      const payload = { data: ['item1'], totalPages: 3, page: 1 };
      const result = setAddHistoryAction(payload);

      expect(result).toEqual({
        type: ADD_HISTORY,
        payload: { ...payload, isFetching: false }
      });
    });
  });

  describe('setUpdateHistoryAction', () => {
    it('should create an action to update history', () => {
      const payload = { data: ['item2'], totalPages: 2, page: 2 };
      const result = setUpdateHistoryAction(payload);

      expect(result).toEqual({
        type: UPDATE_HISTORY,
        payload: { ...payload, isFetching: false }
      });
    });
  });

  describe('setResetHistoryAction', () => {
    it('should create an action to reset history', () => {
      const result = setResetHistoryAction();

      expect(result).toEqual({
        type: RESET_HISTORY
      });
    });
  });
});
