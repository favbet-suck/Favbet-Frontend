import { pathToUrl } from './index';

describe('pathToUrl', () => {
  it('should compile path with string parameters', () => {
    const path = '/users/:userId/posts/:postId';
    const params = {
      userId: '123',
      postId: '456'
    };

    const result = pathToUrl(path, params);

    expect(result).toBe('/users/123/posts/456');
  });

  it('should convert number parameters to strings', () => {
    const path = '/service/:serviceId/users/:userId';
    const params = {
      serviceId: 789,
      userId: 101112
    };

    const result = pathToUrl(path, params);

    expect(result).toBe('/service/789/users/101112');
  });

  it('should return original path on compilation error', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    const invalidPath = '/invalid[path';
    const params = { id: '123' };

    const result = pathToUrl(invalidPath, params);

    expect(result).toBe(invalidPath);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
