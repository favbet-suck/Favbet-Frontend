import { getSnippetsIdsFromPageSettings } from './index';

describe('getSnippetsIdsFromPageSettings', () => {
  it('should return snippet IDs from html-snippet components', () => {
    const pageSettings = {
      components: {
        comp1: {
          type: 'html-snippet',
          config: {
            id: 'snippet-1'
          }
        },
        comp2: {
          type: 'html-snippet',
          config: {
            id: 'snippet-2'
          }
        }
      }
    };
    expect(getSnippetsIdsFromPageSettings(pageSettings)).toEqual([
      'snippet-1',
      'snippet-2'
    ]);
  });

  it('should return snippet IDs from segmented-html-snippet components', () => {
    const pageSettings = {
      components: {
        comp1: {
          type: 'segmented-html-snippet',
          config: {
            slides: [{ snippetId: 'snippet-3' }, { snippetId: 'snippet-4' }]
          }
        }
      }
    };
    expect(getSnippetsIdsFromPageSettings(pageSettings)).toEqual([
      'snippet-3',
      'snippet-4'
    ]);
  });

  it('should return snippet IDs from register components', () => {
    const pageSettings = {
      components: {
        comp1: {
          type: 'register',
          config: {
            steps: [
              { config: { snippetId: 'snippet-5' } },
              { config: { snippetId: 'snippet-6' } }
            ]
          }
        }
      }
    };
    expect(getSnippetsIdsFromPageSettings(pageSettings)).toEqual([
      'snippet-5',
      'snippet-6'
    ]);
  });

  it('should return an empty array if no snippet IDs exist', () => {
    const pageSettings = {
      components: {
        comp1: { type: 'html-snippet', config: { id: '' } },
        comp2: {
          type: 'segmented-html-snippet',
          config: { slides: [{}, {}] }
        },
        comp3: {
          type: 'register',
          config: { steps: [{ config: {} }] }
        }
      }
    };
    expect(getSnippetsIdsFromPageSettings(pageSettings)).toEqual([]);
  });

  it('should return an empty array if components map is empty', () => {
    expect(getSnippetsIdsFromPageSettings({ components: {} })).toEqual([]);
  });
});
