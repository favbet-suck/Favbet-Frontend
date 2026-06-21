import { asyncAttempt, postAsUriParameters } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { checkFIO } from '.';

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(),
  postAsUriParameters: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn((obj) => obj)
}));

jest.mock('lodash-es', () => ({
  isEmpty: jest.fn((obj) => Object.keys(obj).length === 0),
  snakeCase: jest.fn((v) => v)
}));

describe('libs/validators/api/checkFIO', () => {
  const mockedAsyncAttempt = asyncAttempt as jest.MockedFunction<
    typeof asyncAttempt
  >;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns error false when field is missing in response', async () => {
    mockedAsyncAttempt.mockResolvedValue([null, {}]);

    const result = await checkFIO('John', 'firstName', 1);

    expect(result).toEqual({ error: false, errorCode: '' });
    expect(mockedAsyncAttempt).toHaveBeenCalledWith(
      postAsUriParameters,
      apiRoutes.checkFio,
      { firstName: 'John', country_id: 1 }
    );
  });

  it('returns error true when error is "yes"', async () => {
    mockedAsyncAttempt.mockResolvedValue([
      null,
      { firstName: { error: 'yes', errorCode: 'E001' } }
    ]);

    const result = await checkFIO('John', 'firstName', 1);

    expect(result).toEqual({ error: true, errorCode: 'E001' });
  });

  it('returns error false when error is "no"', async () => {
    mockedAsyncAttempt.mockResolvedValue([
      null,
      { firstName: { error: 'no', errorCode: 'E002' } }
    ]);

    const result = await checkFIO('John', 'firstName', 1);

    expect(result).toEqual({ error: false, errorCode: 'E002' });
  });
});
