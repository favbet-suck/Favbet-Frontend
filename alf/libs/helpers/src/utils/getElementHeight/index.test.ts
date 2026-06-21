import getElementHeight from './index';

const div = {
  offsetHeight: 100
} as HTMLDivElement;

window.getComputedStyle = jest
  .fn()
  .mockReturnValue({ marginTop: 0, marginBottom: 0 });

describe('helpers/utils/getElementHeight', () => {
  it('element height = 100px', () => {
    expect(getElementHeight(div)).toBe(100);
  });
  it('not have element in props', () => {
    expect(getElementHeight()).toBe(0);
  });
});
