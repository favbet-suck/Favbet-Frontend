import parseColors from './index';

describe('uikit/utils/parseColors', () => {
  it('parseColors should get string and return ready object', () => {
    const colors = parseColors(`:root {
      --color-general/body_color_1: #ffffff;
      --color-general/body_color_2: #f6f6f6;
      --color-general/body_color_3: #ededed;
      --color-general/bg/bg_color_1: #000055;
    }`);
    expect(colors).toStrictEqual(
      '--bg_color_1: #000055;\n\t--body_color_1: #ffffff;\n\t--body_color_2: #f6f6f6;\n\t--body_color_3: #ededed;\n\t'
    );
  });
});
