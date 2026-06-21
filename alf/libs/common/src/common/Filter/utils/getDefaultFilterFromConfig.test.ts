import { getDefaultFilterFromConfig } from './getDefaultFilterFromConfig';

describe('getDefaultFilterFromConfig', () => {
  it('should return empty object when config is empty', () => {
    expect(getDefaultFilterFromConfig([])).toEqual({});
  });

  it('should use defaultValue when provided', () => {
    const config = [
      {
        key: 'test',
        label: 'test',
        options: [
          { value: 'option1', label: '' },
          { value: 'option2', label: '' }
        ],
        defaultValue: 'default'
      }
    ];

    expect(getDefaultFilterFromConfig(config)).toEqual({ test: 'default' });
  });

  it('should use first option value when no defaultValue', () => {
    const config = [
      {
        key: 'test',
        label: 'test',
        options: [
          { value: 'option1', label: '' },
          { value: 'option2', label: '' }
        ]
      }
    ];

    expect(getDefaultFilterFromConfig(config)).toEqual({ test: 'option1' });
  });

  it('should use undefined as default value if no options are present', () => {
    const config = [{ key: 'test', label: 'test', options: [] }];

    expect(getDefaultFilterFromConfig(config)).toEqual({ test: undefined });
  });

  it('should handle multiple filters', () => {
    const config = [
      {
        key: 'test1',
        label: 'test1',
        options: [{ value: 'option1', label: '' }]
      },
      { key: 'test2', label: 'test2', defaultValue: 'default2', options: [] }
    ];

    expect(getDefaultFilterFromConfig(config)).toEqual({
      test1: 'option1',
      test2: 'default2'
    });
  });
});
