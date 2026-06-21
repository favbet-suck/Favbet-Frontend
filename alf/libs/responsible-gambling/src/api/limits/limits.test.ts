import { commandsActionsMap, LIMIT_TYPES } from '../../constants';
import { mutateLimit } from './utils/mutateLimit';
import { cancelLimit, setLimit } from './limits';

jest.mock('@namespace/socket', () => ({
  socketSend: jest.fn()
}));

jest.mock('./utils/mutateLimit', () => ({
  mutateLimit: jest.fn()
}));

jest.mock('./getLimits', () => ({
  getLimits: jest.fn()
}));

describe('libs/responsible-gambling/src/api/limits', () => {
  const mockType = LIMIT_TYPES.BET_LIMIT;
  const mockPayload = { amount: 100 };
  const mockResponse = { data: { [mockType]: { id: 1, amount: 100 } } };
  const mockedMutateLimit = jest.mocked(mutateLimit);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('"setLimit" API', () => {
    it('should call "mutateLimit" with correct params', () => {
      setLimit(mockType, mockPayload);

      const expectedParam1 = LIMIT_TYPES.BET_LIMIT;
      const expectedParam2 = {
        amount: 100,
        type: commandsActionsMap[LIMIT_TYPES.BET_LIMIT].set
      };

      expect(mutateLimit).toHaveBeenCalledWith(expectedParam1, expectedParam2);
    });

    it('should return correct response', async () => {
      mockedMutateLimit.mockResolvedValue(mockResponse);

      const result = await setLimit(mockType, mockPayload);
      const expected = mockResponse;

      expect(result).toStrictEqual(expected);
    });

    it('should throw an error', async () => {
      const ERROR_MESSAGE = 'random error message';

      mockedMutateLimit.mockRejectedValue(new Error(ERROR_MESSAGE));

      const result = setLimit(mockType, {});

      await expect(result).rejects.toThrow(ERROR_MESSAGE);
    });
  });

  describe('"cancelLimit" API', () => {
    it('should call "mutateLimit" with correct params', () => {
      mockedMutateLimit.mockResolvedValue(mockResponse);

      cancelLimit(mockType, mockPayload);

      const expectedParam1 = LIMIT_TYPES.BET_LIMIT;
      const expectedParam2 = {
        amount: 100,
        type: commandsActionsMap[LIMIT_TYPES.BET_LIMIT].reset
      };

      expect(mutateLimit).toHaveBeenCalledWith(expectedParam1, expectedParam2);
    });

    it('should return correct response', async () => {
      mockedMutateLimit.mockResolvedValue(mockResponse);

      const result = await cancelLimit(mockType, mockPayload);
      const expected = mockResponse;

      expect(result).toStrictEqual(expected);
    });

    it('should throw an error', async () => {
      const ERROR_MESSAGE = 'random error message';

      mockedMutateLimit.mockRejectedValue(new Error(ERROR_MESSAGE));

      const result = cancelLimit(mockType, {});

      await expect(result).rejects.toThrow(ERROR_MESSAGE);
    });
  });
});
