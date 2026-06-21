import { expandSizeValues } from './utils';

describe('@alf-uikit/src/components/Box/utils > expandSizeValues', () => {
  it.each([
    ['s', 8],
    ['s m', '8px 16px'],
    ['s m l', '8px 16px 32px'],
    ['s m l xl', '8px 16px 32px 48px'],
    ['s 10', '8px 0'],
    ['10 s', '0 8px'],
    ['s m 10', '8px 16px 0'],
    ['s m l 10', '8px 16px 32px 0']
  ])('size: "%s", expanded result: "%s"', (size, expected) => {
    expect(expandSizeValues(size)).toEqual(expected);
  });
});
