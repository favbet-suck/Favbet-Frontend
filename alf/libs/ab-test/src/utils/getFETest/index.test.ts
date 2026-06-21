import getRandomIndex from '../getRandomIndex';
import haveOptionInNewFETests from '../haveOptionInNewFETests';
import getFETest from './index';

jest.mock('../getRandomIndex');
jest.mock('../haveOptionInNewFETests');

describe('getFETest', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return existing test if options have not changed', () => {
    const feTest = {
      name: 'feTest',
      options: [
        { name: 'variant-a', percent: 50 },
        { name: 'variant-b', percent: 50 }
      ],
      isAddOnPageInit: false
    };
    const prevFETests = { feTest: 'variant-a' };

    (haveOptionInNewFETests as jest.Mock).mockReturnValue(true);

    const result = getFETest(feTest, prevFETests);

    expect(result).toEqual({ feTest: 'variant-a' });
    expect(haveOptionInNewFETests).toHaveBeenCalledWith(
      'variant-a',
      feTest.options
    );
  });

  it('should select a new test if options have changed', () => {
    const feTest = {
      name: 'feTest',
      options: [
        { name: 'variant-a', percent: 50 },
        { name: 'variant-b', percent: 50 }
      ],
      isAddOnPageInit: false
    };
    const prevFETests = { feTest: 'variant-a' };

    (haveOptionInNewFETests as jest.Mock).mockReturnValue(false);
    (getRandomIndex as jest.Mock).mockReturnValue(1);

    const result = getFETest(feTest, prevFETests);

    expect(result).toEqual({ feTest: 'variant-b' });
    expect(haveOptionInNewFETests).toHaveBeenCalledWith(
      'variant-a',
      feTest.options
    );
    expect(getRandomIndex).toHaveBeenCalledWith([50, 50]);
  });

  it('should select a new test if no previous test exists', () => {
    const feTest = {
      name: 'feTest',
      options: [
        { name: 'variant-a', percent: 30 },
        { name: 'variant-b', percent: 70 }
      ],
      isAddOnPageInit: false
    };
    const prevFETests = {};

    (getRandomIndex as jest.Mock).mockReturnValue(0);

    const result = getFETest(feTest, prevFETests);

    expect(result).toEqual({ feTest: 'variant-a' });
    expect(haveOptionInNewFETests).toHaveBeenCalledWith(
      undefined,
      feTest.options
    );
    expect(getRandomIndex).toHaveBeenCalledWith([30, 70]);
  });

  it('should handle a scenario where the selected index is at the end of the options array', () => {
    const feTest = {
      name: 'feTest',
      options: [
        { name: 'variant-a', percent: 33.33 },
        { name: 'variant-b', percent: 33.33 },
        { name: 'variant-c', percent: 33.33 }
      ],
      isAddOnPageInit: false
    };
    const prevFETests = {};

    (getRandomIndex as jest.Mock).mockReturnValue(2);

    const result = getFETest(feTest, prevFETests);

    expect(result).toEqual({ feTest: 'variant-c' });
  });
});
