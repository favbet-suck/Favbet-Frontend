import { getPageFromBatch, preparePageConfig } from '../../api/getPageConfig';
import { getPageConfigWrapperTypes } from '../getPageConfigWrapperTypes';
import { getActualPageConfig } from './index';

jest.mock('../../api/getPageConfig', () => ({
  getPageFromBatch: jest.fn(),
  preparePageConfig: jest.fn()
}));
jest.mock('../getPageConfigWrapperTypes', () => ({
  getPageConfigWrapperTypes: jest.fn()
}));

describe('getActualPageConfig', () => {
  const pathname = '/test';
  const pageType = 'testPage';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return null if page is empty', () => {
    getPageFromBatch.mockReturnValue({});
    const result = getActualPageConfig({ pathname, pageType });
    expect(result).toBeNull();
    expect(getPageFromBatch).toHaveBeenCalledWith(pathname, {}, false);
  });

  it('should return null if preparePageConfig returns null', () => {
    getPageFromBatch.mockReturnValue({ some: 'data' });
    preparePageConfig.mockReturnValue(null);
    const result = getActualPageConfig({ pathname, pageType });
    expect(result).toBeNull();
  });

  it('should merge pageConfig and wrapperTypes correctly', () => {
    const page = {
      general: {
        pageConfig: {
          pageTitle: 'test'
        }
      }
    };

    const preparedPageConfig = {
      pageConfig: {
        pageData: 'data'
      }
    };

    getPageFromBatch.mockReturnValue(page);
    preparePageConfig.mockReturnValue(preparedPageConfig);
    getPageConfigWrapperTypes.mockReturnValue(['wrapper1', 'wrapper2']);

    const result = getActualPageConfig({ pathname, pageType });

    expect(result).toEqual({
      ...preparedPageConfig,
      pageConfig: {
        pageTitle: 'test',
        pageData: 'data'
      },
      wrapperTypes: ['wrapper1', 'wrapper2']
    });
  });

  it('should call getPageFromBatch with isSSR flag', () => {
    getPageFromBatch.mockReturnValue({});
    getActualPageConfig({ pathname, pageType, isSSR: true });
    expect(getPageFromBatch).toHaveBeenCalledWith(pathname, {}, true);
  });
});
