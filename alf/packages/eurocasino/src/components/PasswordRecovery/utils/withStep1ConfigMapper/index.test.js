import { withStep1ConfigMapper } from './index';

describe('packages/eurocasino/src/components/PasswordRecovery/utils/withStep1ConfigMapper', () => {
  it('should return 1st item with config', () => {
    const INDEX = 0;
    const data = { randomKey: 'randomKey' };
    const config = { randomConfigKey: 'randomConfigKey' };
    const result = withStep1ConfigMapper(config)(data, INDEX);
    const expected = {
      randomKey: 'randomKey',
      config: { randomConfigKey: 'randomConfigKey' }
    };

    expect(result).toStrictEqual(expected);
  });

  it('should not return 1st item with config', () => {
    const INDEX = 1;
    const data = { randomKey: 'randomKey' };
    const config = { randomConfigKey: 'randomConfigKey' };
    const result = withStep1ConfigMapper(config)(data, INDEX);
    const expected = { randomKey: 'randomKey' };

    expect(result).toStrictEqual(expected);
  });
});
