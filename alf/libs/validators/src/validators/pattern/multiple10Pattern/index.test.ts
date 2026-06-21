import { rePatterns as patterns } from '../../../patterns';
import { multiple10Pattern } from './index';

describe('@alf/validators/multiple10Pattern', () => {
  it('should return object with default params', () => {
    const value = patterns.multiple10;
    const message = 'validators.multiple10Pattern';
    const result = multiple10Pattern();
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = patterns.multiple10;
    const message = 'custom message';
    const result = multiple10Pattern(message);
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });
});
