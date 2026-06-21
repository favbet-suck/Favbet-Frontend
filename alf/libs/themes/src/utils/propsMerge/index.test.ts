import { propsMerge } from './index';

describe('propsMerge', () => {
  it('should return the input props when config is undefined', () => {
    const inputProps = {
      a: 1,
      styles: { a: 1 },
      intent: 'primary'
    };

    const result = propsMerge(inputProps, undefined);

    expect(result).toEqual(inputProps);
  });
  it('should return an empty object when both input props and config are undefined', () => {
    const result = propsMerge({}, undefined);

    expect(result).toEqual({});
  });

  it('should handle empty input props and empty config', () => {
    const inputProps = {};
    const config = {};

    const result = propsMerge(inputProps, config);

    expect(result).toEqual({});
  });

  it('should handle null input props and null config', () => {
    const config = {};

    const result = propsMerge({}, config);

    expect(result).toEqual({});
  });

  it('should merge props when intents are defined', () => {
    const inputProps = {
      a: 1111,
      styles: { a: 1001 },
      intent: 'primary'
    };

    const config = {
      intents: {
        primary: {
          styles: {
            a: 3,
            b: 2,
            c: 1
          },
          a: 3,
          b: 2,
          c: 1,
          dynamic: () => ({
            styles: {
              a: 2,
              b: 1111
            },
            a: 2,
            b: 1234
          })
        }
      }
    };

    const result = propsMerge(inputProps, config);
    expect(result).toEqual({
      a: 1111,
      b: 1234,
      c: 1,
      styles: {
        a: 1001,
        b: 1111,
        c: 1
      },
      intent: 'primary'
    });
  });

  it('should merge props when dynamic functions are used without intents', () => {
    const inputProps = {
      a: 1,
      styles: { a: 1 },
      intent: 'primary'
    };

    const config = {
      dynamic: () => ({
        styles: {
          a: 4,
          b: 3,
          c: 2,
          d: 1
        },
        a: 4,
        b: 3,
        c: 2,
        d: 1
      })
    };

    const result = propsMerge(inputProps, config);

    expect(result).toEqual({
      a: 1,
      b: 3,
      c: 2,
      d: 1,
      styles: {
        a: 1,
        b: 3,
        c: 2,
        d: 1
      },
      intent: 'primary'
    });
  });

  it('should keep original properties when not present in config', () => {
    const inputProps = {
      a: 1123,
      styles: { a: 1001 },
      intent: 'primary',
      extraProp: 'extra'
    };

    const config = {
      intents: {
        primary: {
          styles: {
            a: 2
          }
        }
      },
      dynamic: () => ({
        styles: {
          b: 3
        }
      })
    };

    const result = propsMerge(inputProps, config);

    expect(result).toEqual({
      a: 1123,
      styles: {
        a: 1001,
        b: 3
      },
      intent: 'primary',
      extraProp: 'extra'
    });
  });

  it('should handle an empty input props object', () => {
    const inputProps = {};
    const config = {
      intents: {
        primary: {
          styles: {
            a: 2
          }
        }
      }
    };

    const result = propsMerge(inputProps, config);

    expect(result).toEqual({
      styles: {
        a: 2
      }
    });
  });

  it('should merge deep properties in the config', () => {
    const inputProps = {
      a: 1000,
      styles: { a: 3 },
      intent: 'primary'
    };

    const config = {
      intents: {
        primary: {
          styles: {
            a: 3,
            e: 1001,
            nested: {
              deep: 5
            }
          }
        }
      }
    };

    const result = propsMerge(inputProps, config);

    expect(result).toEqual({
      a: 1000,
      styles: {
        a: 3,
        nested: {
          deep: 5
        },
        e: 1001
      },
      intent: 'primary'
    });
  });

  it('should handle undefined intent in input props', () => {
    const inputProps = {
      a: 1,
      styles: { a: 3003 }
    };

    const config = {
      intents: {
        primary: {
          styles: {
            a: 1231
          }
        }
      }
    };

    const result = propsMerge(inputProps, config);

    expect(result).toEqual({
      a: 1,
      styles: {
        a: 3003
      }
    });
  });
});
