import { mockElements, mockNormalize } from '../../mock';
import { normalize } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/games', () => ({
  getFeedGames: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

describe('normalize /utils', () => {
  it('should return correct data', () => {
    expect(normalize(mockElements)).toStrictEqual(mockNormalize);
  });
});
