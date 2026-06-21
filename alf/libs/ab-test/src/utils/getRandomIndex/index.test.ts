import getRandomIndex from './index';

describe('getRandomIndex', () => {
  let randomSpy: jest.SpyInstance;

  afterEach(() => {
    randomSpy.mockRestore();
  });

  it('should return the correct index when probabilities are evenly distributed', () => {
    randomSpy = jest.spyOn(Math, 'random').mockReturnValue(0.1);
    const probabilities = [1, 1, 1, 1];
    const result = getRandomIndex(probabilities);
    expect(result).toBe(0);
  });

  it('should return the correct index for a non-uniform distribution', () => {
    randomSpy = jest.spyOn(Math, 'random').mockReturnValue(0.6);
    const probabilities = [1, 2, 3];
    const result = getRandomIndex(probabilities);
    expect(result).toBe(2);
  });

  it('should handle a single-element probabilities array', () => {
    randomSpy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const probabilities = [10];
    const result = getRandomIndex(probabilities);
    expect(result).toBe(0);
  });
});
