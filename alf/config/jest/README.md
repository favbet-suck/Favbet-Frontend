For run the tests was selected ```Jest``` framework, because:

- the framework from facebook is react friendly,
- fast growing,
- everything works out of the box (expect, code coverage, snapshots, mock callbacks),
- good documentation,
- quickly expands,
- the browser does not open, like in karma with jasmine,
- runs tests in parallel

For UI tests was added ```@testing-library/react```

For hooks tests was added `renderHook` from ```@testing-library/react```

For custom Jest matchers ```@testing-library/jest-dom```

In ```alf``` was created folders ```config/jest``` where was placed all files needed for ```jest```.

- ```jest.config.js``` has all settings, what files to test, what files to coverage, cache settings and others.
- ```jest.setup.js``` require code that helps in tests. In this file we mock localStorage, fetch, Date objects and few our custom utils.
- ```mappers``` folder contain static mappers for css or images in tests
- ```utils``` folder contain out custom utils
- ```utils/socketMock.js``` util which rewrite ```window.WebSocket```.
- ```utils/renderHookWithProps.js``` util which implement ```@testing-library/react-hooks``` ```renderHook``` method, so in tests we can use it more readable.

Added ```babel.config.js``` for processing tests.

Added ```eslint-plugin-jest``` for linter

Now available next commands for testing:

- ```test```  run all tests
- ```test-watch``` run tests in watch mode
- ```test-coverage``` run tests and collect coverage from ```collectCoverageFrom``` field in ```jest.config.js```

In ```.gitignore``` added 2 folders ```.jestcache``` and ```coverage```

- ```.jestcache``` contain cache for jest, tests runs faster with it
- ```coverage``` result of ```test-coverage``` in html view. You can open it in browser.

Examples:

In UI tests you can use ```@testing-library/react``` for working with DOM and simply ```toMatchSnapshot``` from ```Jest```.

```
import { render } from '@testing-library/react';
...
describe('ui-kit/Input', () => {
  it('default props', () => {
    const { container } = render(<Input />);
    expect(container).toMatchSnapshot();
  });
...
```

In modules tests you can use few mocks:

Fetch mocked by ```jest-fetch-mock``` package. You can mock requests, in each test.

```
test('SET_TIMEZONE', async () => {
    fetch.mockResponse(JSON.stringify({ timezone: 'UTC' }));
```

Socket mocked in ```utils/socketMock.js```. In this file ```WebSocket``` global instance rewrited, and give opportunity to mock socket responses. Keys for responses is ```encodeURI(mes)```. ```global.WebSocket.setResponse(message, response)```

```
global.WebSocket.setResponse(
  {
    cmd: 'accounting/set_language',
    cid: 'accounting/set_language',
    data: {
      language: 'en'
    }
  },
  { ok: true }
);
```

For testing hooks, you can use ```renderHookWithProps``` from ```renderHookWithProps.js``` based on ```@testing-library/react-hooks```

```
const { result } = global.renderHookWithProps({
  providers: [
    UserProvider,
    {
      providerComponent: SiteSettingsContext.Provider,
      value: [{ generalRoutes: [{}] }]
    },
    I18nProvider,
    SocketProvider
  ],
  getHook: () => useContext(I18nContext)
});
```

```result``` - value returned by your hook.

localStorage mock based on ```jest-localstorage-mock```

```
expect(localStorage.__STORE__.TRANSLATION_en).toBe(JSON.stringify({ wed: 'wed' }));
```

Add ```README``` for jest and socket.