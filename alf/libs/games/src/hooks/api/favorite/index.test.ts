import { post } from '@namespace/helpers';
import {
  addGameToFavorites,
  getFavoriteGames,
  removeGameFromFavorites
} from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn()
}));

describe('Favorites API Calls', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getFavoriteGames', () => {
    it('should call API with correct endpoint and data', async () => {
      const entityName = 'casino';

      const mockResponse = {
        status: 'success',
        data: {
          casino: [
            { id: 'game1', order_by: 1 },
            { id: 'game2', order_by: 2 }
          ]
        }
      };
      (post as jest.Mock).mockResolvedValueOnce(mockResponse);

      const result = await getFavoriteGames(entityName);

      expect(post).toHaveBeenCalledWith(
        '/service/pds/v1/favorites/get_entities',
        {
          entities: [entityName]
        }
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('addGameToFavorites', () => {
    it('should call API with correct endpoint and data', async () => {
      const entityName = 'casino';
      const id = 'game3';

      const mockResponse = {
        status: 'success',
        data: null
      };
      (post as jest.Mock).mockResolvedValueOnce(mockResponse);

      const result = await addGameToFavorites({ entityName, id });

      expect(post).toHaveBeenCalledWith('/service/pds/v1/favorites/save', {
        [entityName]: [{ id }]
      });
      expect(result).toEqual(mockResponse);
    });
  });

  describe('removeGameFromFavorites', () => {
    it('should call API with correct endpoint and data', async () => {
      const entityName = 'casino';
      const id = 'game1';

      const mockResponse = {
        status: 'success',
        data: {
          casino: [{ id: 'game1', service_id: 0 }]
        }
      };
      (post as jest.Mock).mockResolvedValueOnce(mockResponse);

      const result = await removeGameFromFavorites({ entityName, id });

      expect(post).toHaveBeenCalledWith('/service/pds/v1/favorites/delete', {
        [entityName]: [{ id }]
      });
      expect(result).toEqual(mockResponse);
    });
  });
});
