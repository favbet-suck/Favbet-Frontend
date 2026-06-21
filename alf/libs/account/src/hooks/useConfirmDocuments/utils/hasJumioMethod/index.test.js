import hasJumioMethod from './index';

describe('account/useConfirmDocuments/hasJumioMethod', () => {
  it('JUMIO exists', () => {
    const items = [{ verification_methods: ['jumio'] }];
    const result = hasJumioMethod(items);
    expect(result).toBe(true);
  });

  it('JUMIO doesn\t exist', () => {
    const items = [{ verification_methods: ['manual'] }];
    const result = hasJumioMethod(items);
    expect(result).toBe(false);
  });
});
