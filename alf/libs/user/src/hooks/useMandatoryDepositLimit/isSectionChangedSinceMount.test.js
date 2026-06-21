import { isSectionChangedSinceMount } from './isSectionChangedSinceMount';

describe('isSectionChangedSinceMount', () => {
  it('should return false when mountedOnSection is null', () => {
    const result = isSectionChangedSinceMount({
      currentSection: 'sports',
      mountedOnSection: null,
      isNotificationHiddenOnPrevPage: true
    });

    expect(result).toEqual(false);
  });

  it('should return true when notification is not hidden and currentSection is different from mountedOnSection', () => {
    const result = isSectionChangedSinceMount({
      currentSection: 'casino',
      mountedOnSection: 'sports',
      isNotificationHiddenOnPrevPage: false
    });

    expect(result).toEqual(true);
  });

  it('should return false when notification is hidden and currentSection is the same as mountedOnSection', () => {
    const result = isSectionChangedSinceMount({
      currentSection: 'sports',
      mountedOnSection: 'sports',
      isNotificationHiddenOnPrevPage: true
    });

    expect(result).toEqual(false);
  });
});
