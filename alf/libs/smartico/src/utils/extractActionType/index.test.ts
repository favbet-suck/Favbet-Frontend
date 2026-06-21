import { extractActionType } from './index';

describe('extractActionType', () => {
  it('should extract action type from smartico frame with slash', () => {
    const result = extractActionType('s/loyalty');

    expect(result).toBe('loyalty');
  });

  it('should return empty string when no slash present', () => {
    const result = extractActionType('loyalty');

    expect(result).toBe('');
  });

  it('should return empty string when frame is empty', () => {
    const result = extractActionType('');

    expect(result).toBe('');
  });
});
