import { createWithdrawCardListOptions } from './index';

jest.mock('@namespace/icons2', () => ({
  Icon: jest.fn(() => 'MockedIcon')
}));

describe('createWithdrawCardListOptions', () => {
  const t = jest.fn();
  const styles = { dropDownIcon: 'dropDownIconClass' };
  const userTokens = [
    { hasNtf: true, name: 'Card 1', paymentToken: 'token1' },
    { hasNtf: false, name: 'Card 2', paymentToken: 'token2' }
  ];

  it('should return options with additional verification info and icon when isWithdrawHasDocRequestedNotification is true', () => {
    t.mockReturnValue('Additional verification needed');
    const isWithdrawHasDocRequestedNotification = true;

    const result = createWithdrawCardListOptions({
      userTokens,
      styles,
      t,
      isWithdrawHasDocRequestedNotification
    });

    expect(result).toEqual([
      {
        hasNtf: true,
        ntf: 'Additional verification needed',
        iconElement: expect.anything(),
        title: 'Card 1',
        value: 'token1'
      },
      {
        title: 'Card 2',
        value: 'token2'
      }
    ]);
  });

  it('should return options without additional verification info when isWithdrawHasDocRequestedNotification is false', () => {
    const isWithdrawHasDocRequestedNotification = false;

    const result = createWithdrawCardListOptions({
      userTokens,
      styles,
      t,
      isWithdrawHasDocRequestedNotification
    });

    expect(result).toEqual([
      {
        title: 'Card 1',
        value: 'token1'
      },
      {
        title: 'Card 2',
        value: 'token2'
      }
    ]);
    expect(t).not.toHaveBeenCalled();
  });

  it('should return an empty array when userTokens is undefined', () => {
    const result = createWithdrawCardListOptions({
      userTokens: undefined,
      styles,
      t,
      isWithdrawHasDocRequestedNotification: true
    });

    expect(result).toEqual([]);
  });
});
