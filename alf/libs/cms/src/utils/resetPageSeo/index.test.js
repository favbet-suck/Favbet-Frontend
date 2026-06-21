import { resetPageSeo } from './index';

describe('resetPageSeo', () => {
  it('should return null if matchedPath is falsy', () => {
    expect(resetPageSeo(null)).toBeNull();
    expect(resetPageSeo(undefined)).toBeNull();
  });

  it('should remove SEO keys from pageConfig', () => {
    const matchedPath = {
      id: 1,
      general: {
        pageConfig: {
          pageTitle: 'Title',
          pageTitleTranslation: 'Title translation',
          metaDescription: 'Description',
          otherKey: 'value'
        }
      }
    };

    const result = resetPageSeo(matchedPath);

    expect(result).toEqual({
      id: 1,
      general: {
        pageConfig: {
          otherKey: 'value'
        }
      }
    });
  });

  it('should keep other top-level properties untouched', () => {
    const matchedPath = {
      id: 123,
      slug: 'home',
      general: {
        pageConfig: {
          pageTitle: 'Title',
          custom: 'customValue'
        }
      }
    };

    const result = resetPageSeo(matchedPath);

    expect(result.id).toBe(123);
    expect(result.slug).toBe('home');
    expect(result.general.pageConfig).toEqual({
      custom: 'customValue'
    });
  });

  it('should handle missing general property', () => {
    const matchedPath = {
      id: 1
    };

    const result = resetPageSeo(matchedPath);

    expect(result).toEqual({
      id: 1,
      general: {
        pageConfig: {}
      }
    });
  });

  it('should handle missing pageConfig', () => {
    const matchedPath = {
      general: {}
    };

    const result = resetPageSeo(matchedPath);

    expect(result).toEqual({
      general: {
        pageConfig: {}
      }
    });
  });

  it('should not mutate original object', () => {
    const matchedPath = {
      general: {
        pageConfig: {
          pageTitle: 'Title',
          keep: 'value'
        }
      }
    };

    const copy = JSON.parse(JSON.stringify(matchedPath));

    resetPageSeo(matchedPath);

    expect(matchedPath).toEqual(copy);
  });
});
