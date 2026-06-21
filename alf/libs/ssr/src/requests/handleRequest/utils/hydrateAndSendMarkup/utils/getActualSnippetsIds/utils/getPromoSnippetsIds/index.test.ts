import { getPromoSnippetsIds } from './index';

const mockPromotions = [
  {
    promoId: 'test-active-promotion-10',
    defaultDescriptionSnippetId: 'header.drops_and_wins',
    settingsPerCurrency: [
      { currency: 'USD', descriptionSnippetId: 'currency-snippet-1' },
      { currency: 'UAH', descriptionSnippetId: 'currency-snippet-2' },
      { currency: 'EUR', descriptionSnippetId: 'currency-snippet-1' }
    ],
    promotionPageItems: [
      { item: 'htmlSnippet', snippetId: 'page-snippet-1' },
      { item: 'htmlSnippet', snippetId: 'page-snippet-2' }
    ]
  }
];

describe('getPromoSnippetsIds', () => {
  it('should return correct snippets when promoId matches', () => {
    const result = getPromoSnippetsIds({
      promotions: mockPromotions,
      promoId: 'test-active-promotion-10'
    });
    expect(result).toEqual([
      'header.drops_and_wins',
      'page-snippet-1',
      'page-snippet-2',
      'currency-snippet-1',
      'currency-snippet-2'
    ]);
  });

  it('should return an empty array when promoId does not match', () => {
    const result = getPromoSnippetsIds({
      promotions: mockPromotions,
      promoId: 'non-existing-promo'
    });
    expect(result).toEqual([]);
  });

  it('should return an empty array when promotions list is empty', () => {
    const result = getPromoSnippetsIds({
      promotions: [],
      promoId: 'test-active-promotion-10'
    });
    expect(result).toEqual([]);
  });

  it('should exclude undefined or empty snippet IDs', () => {
    const promotionsWithEmptySnippets = [
      {
        promoId: 'test-active-promotion-11',
        defaultDescriptionSnippetId: '',
        settingsPerCurrency: [{ descriptionSnippetId: '', currency: 'USD' }],
        promotionPageItems: [{ item: 'htmlSnippet', snippetId: '' }]
      }
    ];
    const result = getPromoSnippetsIds({
      promotions: promotionsWithEmptySnippets,
      promoId: 'test-active-promotion-11'
    });
    expect(result).toEqual([]);
  });
});
