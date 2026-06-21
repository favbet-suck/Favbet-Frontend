import { MockStore } from '../../mocks';
import { selectTeasersLoadedByLineKey } from './index';

describe('selectTeasersLoadedByLineKey', () => {
  it('should return undefined if lineKey does not exist in teasersDataState', () => {
    const selector = selectTeasersLoadedByLineKey('nonexistent-key');

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });

  it('should return teasersLoaded status for existing lineKey', () => {
    const mockStoreWithTeasers = {
      ...MockStore,
      teasersDataState: {
        'test-line-key': true,
        'another-key': false
      }
    };

    const selector = selectTeasersLoadedByLineKey('test-line-key');
    const result = selector(mockStoreWithTeasers);

    expect(result).toBe(true);
  });

  it('should return false for lineKey with false status', () => {
    const mockStoreWithTeasers = {
      ...MockStore,
      teasersDataState: {
        'test-line-key': false
      }
    };

    const selector = selectTeasersLoadedByLineKey('test-line-key');
    const result = selector(mockStoreWithTeasers);

    expect(result).toBe(false);
  });
});
