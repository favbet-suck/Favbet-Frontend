import { waitForElement } from '../waitForElement';
import { waitForElements } from './index';

jest.mock('../waitForElement', () => ({
  waitForElement: jest.fn()
}));

describe('waitForElements', () => {
  it('wraps a string selector into a single-element array', async () => {
    (waitForElement as jest.Mock).mockResolvedValueOnce('element');
    const selector = '.target' as unknown as string[];

    await expect(waitForElements(selector)).resolves.toEqual(['element']);
    expect(waitForElement).toHaveBeenCalledWith('.target', {
      timeout: undefined,
      checkEl: undefined
    });
  });

  it('waits for each selector in the provided array', async () => {
    (waitForElement as jest.Mock)
      .mockResolvedValueOnce('first')
      .mockResolvedValueOnce('second');

    await expect(waitForElements(['.first', '.second'])).resolves.toEqual([
      'first',
      'second'
    ]);
  });

  it('returns an empty array when called without selectors', async () => {
    await expect(waitForElements()).resolves.toEqual([]);
  });

  it('passes timeout and predicate options through for array selectors', async () => {
    const checkEl = jest.fn();
    (waitForElement as jest.Mock).mockResolvedValueOnce('first');

    await waitForElements(['.first'], { timeout: 10, checkEl });

    expect(waitForElement).toHaveBeenCalledWith('.first', {
      timeout: 10,
      checkEl
    });
  });
});
