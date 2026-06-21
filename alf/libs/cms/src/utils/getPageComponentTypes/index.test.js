import { getPageComponentTypes } from './index';

describe('getPageComponentTypes', () => {
  it('should return array if config has no components', () => {
    const config = {
      layout: {
        columns: ['column1', 'column2'],
        components: null
      }
    };

    const result = getPageComponentTypes(config);
    expect(result).toEqual([]);
  });

  it('should return empty array if no components exist in layout', () => {
    const config = {
      layout: { columns: [['header', 'footer']] },
      components: { sidebar: { type: 'SidebarType' } }
    };
    const result = getPageComponentTypes(config);
    expect(result).toEqual([]);
  });

  it('should return component types that exist in layout', () => {
    const config = {
      layout: { columns: [['header', 'footer', 'sidebar']] },
      components: {
        header: { type: 'HeaderType' },
        footer: { type: 'FooterType' },
        sidebar: { type: 'SidebarType' },
        notUsed: { type: 'NotUsedType' }
      }
    };
    const result = getPageComponentTypes(config);
    expect(result).toEqual(['HeaderType', 'FooterType', 'SidebarType']);
  });

  it('should handle multiple columns correctly', () => {
    const config = {
      layout: { columns: [['header'], ['footer', 'sidebar']] },
      components: {
        header: { type: 'HeaderType' },
        footer: { type: 'FooterType' },
        sidebar: { type: 'SidebarType' }
      }
    };
    const result = getPageComponentTypes(config);
    expect(result).toEqual(['HeaderType', 'FooterType', 'SidebarType']);
  });

  it('should return empty array if layout is missing', () => {
    const config = { components: { header: { type: 'HeaderType' } } };
    expect(() => getPageComponentTypes(config)).toThrow(TypeError);
  });
});
