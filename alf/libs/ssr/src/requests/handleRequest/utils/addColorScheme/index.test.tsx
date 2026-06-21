import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { COLOR_SCHEME_PLUGS } from '../../../../constants';
import { addColorScheme } from './index';

jest.mock('./utils/getColorScheme', () => ({
  getColorScheme: jest.fn(() => ({
    activeColorScheme: 'dark',
    selectedColorMode: 'dark'
  }))
}));

describe('addColorScheme', () => {
  it('should correctly replace placeholders and add color scheme classes', () => {
    const mockResponseData = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Mock data</title>
</head>
<body>
  <main>
    <h1>Mock response data</h1>
  </main>
  <script id="ssr-data"></script>
</body>
</html>`;

    const inputParams = {
      CSS_THEME: 'crypto_casino',
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK],
      cookies: {},
      responseData: mockResponseData
    };
    expect(addColorScheme(inputParams)).toMatchSnapshot();
  });

  it('should replace active theme and active color scheme placeholders', () => {
    const inputParams = {
      CSS_THEME: 'crypto_casino',
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK],
      cookies: {},
      responseData: `<body>
        <div>Active theme: ${COLOR_SCHEME_PLUGS.ACTIVE_THEME}</div>
        <div>Active color scheme: ${COLOR_SCHEME_PLUGS.ACTIVE_COLOR_SCHEME}</div>
        <script id="ssr-data"></script>
      </body>`
    };

    expect(addColorScheme(inputParams)).toMatchSnapshot();
  });
});
