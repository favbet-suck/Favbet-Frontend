import { clone } from 'ramda';
import { formatFilterItems } from './utils';

// region Mock Data
const sportsDataEmpty = [{}, {}, {}];

const sportsDataEn = [
  {
    1: { name: 'Soccer' },
    2: { name: 'Tennis' }
  },
  { 1766: { name: 'Summaries' }, 922: { name: 'Europe' } },
  { 188740: { name: 'Nations League' } }
];

const filterItemsBase = [
  {
    sportId: 1,
    categoryId: 922,
    tournamentId: 188740
  },
  {
    sportId: 1,
    categoryId: 1766
  },
  {
    sportId: 2
  }
];

const filterItemsStr = [
  {
    sportId: 1,
    categoryId: '1766',
    tournamentId: 252618,
    status: 'active'
  },
  {
    sportId: 1,
    categoryId: '1766',
    tournamentId: 330712,
    status: 'active'
  }
];

const filterItemsBaseEn1 = [
  {
    sportId: 1,
    categoryId: 922,
    tournamentId: 188740,
    name: ['Soccer-1', 'Europe-1', 'Nations League-1']
  },
  {
    sportId: 1,
    categoryId: 1766,
    name: ['Soccer-1']
  },
  {
    sportId: 2,
    name: ['Tennis-1']
  }
];

const filterItemsBaseUa = [
  {
    sportId: 1,
    categoryId: 922,
    tournamentId: 188740,
    name: ['Футбол', 'Європа', 'Ліга Націй']
  },
  {
    sportId: 1,
    categoryId: 1766,
    name: ['Футбол', 'Підсумки']
  },
  {
    sportId: 2,
    name: ['Теніс']
  },
  {
    sportId: 1,
    categoryId: 1007,
    name: ['Футбол', 'Австралія']
  }
];
// endregion

describe('formatFilterItems', () => {
  describe('should format filter items', () => {
    it('according to format', () => {
      const result = formatFilterItems(sportsDataEmpty)(filterItemsBase);
      const expected = clone(filterItemsBase);
      expected[0].txt = '1 | 922 | 188740';
      expected[1].txt = '1 | 1766';
      expected[2].txt = '2';

      expect(result).toEqual(expected);
    });

    it('with empty filterItems', () => {
      const result = formatFilterItems(sportsDataEmpty)();

      expect(result).toEqual([]);
    });

    it('when categoryId is string', () => {
      const result = formatFilterItems(sportsDataEmpty)(filterItemsStr);
      const expected = clone(filterItemsStr);
      expected[0].txt = '1 | 1766 | 252618';
      expected[1].txt = '1 | 1766 | 330712';

      expect(result).toEqual(expected);
    });

    it('with their names', () => {
      const result = formatFilterItems(sportsDataEmpty)(filterItemsBaseEn1);
      const expected = clone(filterItemsBaseEn1);
      expected[0].txt = 'Soccer-1 | Europe-1 | Nations League-1';
      expected[1].txt = 'Soccer-1 | 1766';
      expected[2].txt = 'Tennis-1';

      expect(result).toEqual(expected);
    });

    it('with names from sportData', () => {
      const result = formatFilterItems(sportsDataEn)(filterItemsBase);
      const expected = clone(filterItemsBase);

      expected[0].txt = 'Soccer | Europe | Nations League';
      expected[1].txt = 'Soccer | Summaries';
      expected[2].txt = 'Tennis';

      expect(result).toEqual(expected);
    });

    it('with fallback names from sportsData', () => {
      const result = formatFilterItems(sportsDataEn)(filterItemsBaseEn1);
      const expected = clone(filterItemsBaseEn1);

      expected[0].txt = 'Soccer-1 | Europe-1 | Nations League-1';
      expected[1].txt = 'Soccer-1 | Summaries';
      expected[2].txt = 'Tennis-1';

      expect(result).toEqual(expected);
    });
  });

  describe('should sort formatted items', () => {
    it('by ids', () => {
      const reversedItems = [...filterItemsBase].reverse();
      const result = formatFilterItems(sportsDataEmpty)(reversedItems);
      const expected = clone(filterItemsBase);
      expected[0].txt = '1 | 922 | 188740';
      expected[1].txt = '1 | 1766';
      expected[2].txt = '2';

      expect(result).toEqual(expected);
    });

    it('according to locale', () => {
      const result = formatFilterItems(sportsDataEmpty)(filterItemsBaseUa);
      const expected = [
        {
          ...filterItemsBaseUa[2],
          txt: 'Теніс'
        },
        {
          ...filterItemsBaseUa[3],
          txt: 'Футбол | Австралія'
        },
        {
          ...filterItemsBaseUa[0],
          txt: 'Футбол | Європа | Ліга Націй'
        },
        {
          ...filterItemsBaseUa[1],
          txt: 'Футбол | Підсумки'
        }
      ];

      expect(result).toEqual(expected);
    });
  });
});
