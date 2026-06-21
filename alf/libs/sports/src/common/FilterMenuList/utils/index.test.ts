import { createCategoryItemPath } from './index';

describe('createCategoryItemPath (timeFilter behavior): ', () => {
  it('should preserve the timeFilter parameter when isActive is true', () => {
    const result = createCategoryItemPath({
      basePath: '/menu',
      categoryId: '123',
      isActive: true,
      search: 'timeFilter=24h&q=test'
    });

    expect(result).toBe('/menu/123?timeFilter=24h');
  });

  it('should remove all parameters when isActive is false', () => {
    const result = createCategoryItemPath({
      basePath: '/menu',
      categoryId: '123',
      isActive: false,
      search: 'timeFilter=24h&q=test'
    });

    expect(result).toBe('/menu/123');
  });

  it('should return path without any params if timeFilter is not present in search', () => {
    const result = createCategoryItemPath({
      basePath: '/menu',
      categoryId: '123',
      isActive: true,
      search: 'sort=asc&viewMode=grid'
    });

    expect(result).toBe('/menu/123');
  });

  it('should handle empty search string and return base path with category', () => {
    const result = createCategoryItemPath({
      basePath: '/menu',
      categoryId: '123',
      isActive: true,
      search: ''
    });

    expect(result).toBe('/menu/123');
  });
});
