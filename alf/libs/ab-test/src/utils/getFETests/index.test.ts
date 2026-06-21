import getRandomIndex from '../getRandomIndex';
import haveOptionInNewFETests from '../haveOptionInNewFETests';
import getFETests from './index';

jest.mock('../getRandomIndex');
jest.mock('../haveOptionInNewFETests');

describe('getABTests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return existing test if options have not changed', () => {
    const abTestsData = [
      {
        name: 'abTest',
        options: [
          { name: 'variant-a', percent: 50 },
          { name: 'variant-b', percent: 50 }
        ],
        isAddOnPageInit: true
      }
    ];
    const prevABTests = { abTest: 'variant-a' };

    (haveOptionInNewFETests as jest.Mock).mockReturnValue(true);

    const result = getFETests(abTestsData, prevABTests);

    expect(result.newTests).toEqual({});
    expect(result.feTests).toEqual({ abTest: 'variant-a' });
  });

  it('should add new test if isAddOnPageInit is true and no previous test exists', () => {
    const abTestsData = [
      {
        name: 'abTest',
        options: [
          { name: 'variant-a', percent: 50 },
          { name: 'variant-b', percent: 50 }
        ],
        isAddOnPageInit: true
      }
    ];
    const prevABTests = {};

    (getRandomIndex as jest.Mock).mockReturnValue(1);

    const result = getFETests(abTestsData, prevABTests);

    expect(result.newTests).toEqual({ abTest: 'variant-b' });
    expect(result.feTests).toEqual({ abTest: 'variant-b' });
  });

  it('should not add a new test if isAddOnPageInit is false', () => {
    const abTestsData = [
      {
        name: 'abTest',
        options: [
          { name: 'variant-a', percent: 50 },
          { name: 'variant-b', percent: 50 }
        ],
        isAddOnPageInit: false
      }
    ];
    const prevABTests = {};

    const result = getFETests(abTestsData, prevABTests);

    expect(result.newTests).toEqual({});
    expect(result.feTests).toEqual({});
  });

  it('should handle multiple test variants correctly', () => {
    const abTestsData = [
      {
        name: 'abTest',
        options: [
          { name: 'variant-a', percent: 50 },
          { name: 'variant-b', percent: 50 }
        ],
        isAddOnPageInit: true
      },
      {
        name: 'abTest2',
        options: [
          { name: 'variant-a', percent: 30 },
          { name: 'variant-b', percent: 70 }
        ],
        isAddOnPageInit: false
      }
    ];
    const prevABTests = { abTest: 'variant-a' };

    (haveOptionInNewFETests as jest.Mock).mockReturnValue(false);
    (getRandomIndex as jest.Mock).mockReturnValue(1);

    const result = getFETests(abTestsData, prevABTests);

    expect(result.newTests).toEqual({
      abTest: 'variant-b'
    });
    expect(result.feTests).toEqual({ abTest: 'variant-b' });
  });
});
