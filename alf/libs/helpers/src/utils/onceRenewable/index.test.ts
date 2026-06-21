import onceRenewable from '.';

describe('libs/helpers/src/utils/onceRenewable', () => {
  it('should execute passed function once', () => {
    const identity = jest.fn((v) => v);
    const identityOnce = onceRenewable(identity);
    const arg1 = [{ test: 1 }];
    const arg2 = [{ test: 2 }];

    identityOnce(arg1);
    identityOnce(arg2);

    expect(identity).toHaveBeenCalledTimes(2);
  });

  it('should execute passed function twice', () => {
    const identity = jest.fn((v) => v);
    const identityOnce = onceRenewable(identity);
    const arg1 = [{ test: 1 }];
    const arg2 = [{ test: 1 }];

    identityOnce(arg1);
    identityOnce(arg2);

    expect(identity).toHaveBeenCalledTimes(1);
  });
});
