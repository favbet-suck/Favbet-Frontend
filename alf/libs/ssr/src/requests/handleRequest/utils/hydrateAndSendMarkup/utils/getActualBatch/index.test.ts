import { getMatchedPathFromBatch } from '@namespace/cms/src/utils/getMatchedPathFromBatch';
import { getActualBatch } from './index';

jest.mock('@namespace/cms/src/utils/getMatchedPathFromBatch', () => ({
  getMatchedPathFromBatch: jest.fn()
}));

describe('getActualBatch', () => {
  const batch = {
    '/license': {
      path: '/license',
      general: { pageConfig: {} },
      desktop: { layout: {}, components: {}, pageConfig: {} },
      mobile: { layout: {}, components: {}, pageConfig: {} }
    },
    '/license/actual': {
      path: '/license/actual',
      general: { pageConfig: {} },
      desktop: { layout: {}, components: {}, pageConfig: {} },
      mobile: { layout: {}, components: {}, pageConfig: {} }
    }
  };

  it('should return matched batch when getMatchedPathFromBatch finds a match', () => {
    (getMatchedPathFromBatch as jest.Mock).mockReturnValue('/license');
    const result = getActualBatch(batch, '/en/license');

    expect(result).toEqual({
      '/license': batch['/license']
    });
  });

  it('should return oldMatchedPath when getMatchedPathFromBatch does not find a match', () => {
    (getMatchedPathFromBatch as jest.Mock).mockReturnValue(null);
    const result = getActualBatch(batch, '/en/license');

    expect(result).toEqual({
      '/license': batch['/license']
    });
  });

  it('should return an empty object if batch is empty', () => {
    const result = getActualBatch({}, '/en/license');
    expect(result).toEqual({});
  });
});
