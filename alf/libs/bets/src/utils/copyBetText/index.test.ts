import { copyBetText } from './index';

describe('bets/utils', () => {
  const mockTranslate = (key: string) => key;

  const defaultProps = {
    roundId: '12345',
    gameName: 'Test Game',
    providerName: 'Test Provider',
    date: '2024-03-20',
    providerTotalBet: '100',
    winResult: ['win', 'loss'],
    translate: mockTranslate
  };

  it('should return formatted text with all fields', () => {
    const result = copyBetText(defaultProps);

    expect(result).toBe(
      'web.casinohistory.copyRound.roundId: 12345\n' +
        '    web.casinohistory.copyRound.gameName: Test Game\n' +
        '    web.casinohistory.copyRound.providerName: Test Provider,\n' +
        '    web.casinohistory.copyRound.betTime: 2024-03-20\n' +
        '    web.casinohistory.copyRound.bet: 100\n' +
        '    web.casinohistory.copyRound.result: win, loss'
    );
  });

  it('should handle empty winResult array', () => {
    const props = {
      ...defaultProps,
      winResult: []
    };

    const result = copyBetText(props);
    expect(result).toContain('web.casinohistory.copyRound.result: ');
  });

  it('should handle single winResult', () => {
    const props = {
      ...defaultProps,
      winResult: ['win']
    };

    const result = copyBetText(props);
    expect(result).toContain('web.casinohistory.copyRound.result: win');
  });

  it('should handle custom translate function', () => {
    const customTranslate = (key: string) => `translated_${key}`;
    const props = {
      ...defaultProps,
      translate: customTranslate
    };

    const result = copyBetText(props);
    expect(result).toContain('translated_web.casinohistory.copyRound.roundId');
  });
});
