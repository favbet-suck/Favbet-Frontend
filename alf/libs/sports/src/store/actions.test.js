import { act } from '@testing-library/react';
import { post } from '@namespace/helpers';
import { sportsbookActions } from './actions';

const {
  SAVE_FAVORITE_EVENT,
  SAVE_FAVORITE_SPORT,
  REMOVE_FAVORITE_EVENT,
  REMOVE_FAVORITE_SPORT
} = sportsbookActions;

jest.mock('@namespace/helpers', () => ({
  post: jest.fn(),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  getLocalStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  LOCAL_STORAGE_KEYS: {
    USER_SEGMENTS_FILTER: 'USER_SEGMENTS_FILTER'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/common', () => ({
  LINE_VIEW_TYPES: jest.fn().mockReturnValue({}),
  lazyComponent: jest.fn()
}));

// todo add more tests:
//  1) cover logical paths in existing actions
//  2) add 'reducer' actions to tests (such as SET_EVENTS etc)
describe('sports/actions', () => {
  describe('Favorites', () => {
    it('SAVE_FAVORITE_EVENT', async () => {
      await act(() =>
        SAVE_FAVORITE_EVENT({
          eventId: 123,
          serviceId: 0
        })
      );

      expect(post).toHaveBeenCalledWith('/service/pds/v1/favorites/save', {
        events: [{ id: 123, serviceId: 0 }]
      });
    });

    it('SAVE_FAVORITE_SPORT', async () => {
      await act(() => SAVE_FAVORITE_SPORT({ sportId: 0 }));

      expect(post).toHaveBeenCalledWith('/service/pds/v1/favorites/save', {
        sports: [{ id: 0 }]
      });
    });

    it('REMOVE_FAVORITE_EVENT', async () => {
      await act(() =>
        REMOVE_FAVORITE_EVENT({
          eventId: 123,
          serviceId: 0
        })
      );

      expect(post).toHaveBeenCalledWith('/service/pds/v1/favorites/delete', {
        events: [{ id: 123, serviceId: 0 }]
      });
    });

    it('REMOVE_FAVORITE_SPORT', async () => {
      await act(() => REMOVE_FAVORITE_SPORT({ sportId: 0 }));

      expect(post).toHaveBeenCalledWith('/service/pds/v1/favorites/delete', {
        sports: [{ id: 0 }]
      });
    });
  });
});
