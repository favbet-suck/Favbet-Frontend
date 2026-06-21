# Jest

## General

To run tests was selected `Jest` framework, because:

- the framework from facebook is React friendly
- fast-growing
- everything works out of the box (expect, code coverage, snapshots, mock callbacks)
- good documentation
- quickly expands
- the browser does not open, like in karma with jasmine
- runs tests in parallel

For UI and hook tests we use `@testing-library/react`

In `alf` was created folders `config/jest` where was placed all files needed for `jest`.

- `jest.config.js` has all settings, what files to test, what files to coverage, cache settings and others.
- `jest.setup.js` require code that helps in tests. In this file we mock localStorage, fetch, Date objects and few our custom utils.
- `mappers` folder contain static mappers for css or images in tests
- `utils` folder contain out custom utils
- `utils/socketMock.js` util which rewrite `window.WebSocket`.
- `utils/renderHookWithProps.js` util which is a wrapper over `@testing-library/react` `renderHook` method, which allows for more simple way to provide Context providers for hooks that require them.

Added `babel.config.js` for processing tests.

Added `eslint-plugin-jest` for linter

Now available next commands for testing:

- `yarn test` - run all tests
- `yarn test libs/folder/…` - run single test or all tests in a separate folder
- `yarn test -u` - run all tests and update snapshots
- `yarn test-watch` - run tests in watch mode
- `yarn test-coverage` - run tests and collect coverage from `collectCoverageFrom` field
  in `jest.config.js`.
- `yarn test-coverage libs/folder/` - run coverage for a single test or all tests in a separate folder

In `.gitignore` added 2 folders `.jestcache` and `coverage`

- `.jestcache` contain cache for jest, tests runs faster with it
- `coverage` result of `test-coverage` in html view. You can open `index.html` in browser, find your test
  file and check coverage by Statements / Branches / Functions / Lines and see which parts of the code have not been
  tested.

`Jest` documentations - https://jestjs.io/docs/api

`React testing library` documentations - https://testing-library.com/docs/

Examples:

In UI tests you can use `@testing-library/react` for working with DOM and simply `toMatchSnapshot`
from `Jest`:

```jsx
import { render } from '@testing-library/react';

describe('ui-kit/Input', () => {
  it('default props', () => {
    const { container } = render(<Input />);
    expect(container).toMatchSnapshot();
  });
});
```

Example with testing click on HTML element:

```jsx
it('should render Popover with additional params', () => {
  const { container } = render(
    <Popover
      trigger={<div>Test</div>}
      disabledToggleInWrapper={true}
      classNames={{
        triggerClass: 'triggerClass'
      }}
    />
  );
  const inputNode = container.querySelector('.triggerClass');
  inputNode.click();
  expect(container).toMatchSnapshot();
});
```

DOM Testing Library also exports a screen object which has every query that is pre-bound to `document.body`:

```jsx
it('should render PhoneSearch with non-empty "isoCode"', () => {
  render(<PhoneSearch value={{ isoCode: 'UA', number: '' }} />);

  const result = screen.queryByTestId('flag');

  expect(result).toBeInTheDocument();
});
```

In modules tests you can use few mocks:

Fetch mocked by `jest-fetch-mock` package. You can mock requests, in each test.

```js
it('SET_TIMEZONE', async () => {
  fetch.mockResponse(JSON.stringify({ timezone: 'UTC' }));
  // ...
});
```

Also, you can mock packages before your test if that values will be correct for all `it`:

```js
jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((text) => text),
    language: 'UA',
    timezone: 'Europe/Kiev'
  }),
  useHistory: jest.fn().mockReturnValue({
    push: jest.fn()
  })
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(() => ({
    errorNotification: jest.fn()
  })),
  NOTIFICATION_TYPES: {}
}));

describe('useBonusDetailsBs', () => {
  // ...
});
```

If you need different values for different `it` use `jest.fn().mockImplementation()`:

```js
jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

describe('useBonusDetailsBs', () => {
  it('should return expected data', () => {
    useContext.mockImplementation(() => [{ bonus: {...}, bonusTmpl: {...} }]);
    // ...
  });

  it('should return empty context', () => {
    useContext.mockImplementation(() => [{}]);
    // ...
  });
});
```

If you have extensive mocks in separate file - you can import them into `jest.mock` directly (avoid copy-pasting):

```js
jest.mock('../api/getHash', () => ({
  getHash: jest
    .fn()
    .mockReturnValueOnce(require('../mocks').fetchHashResponses[0])
    .mockReturnValueOnce(require('../mocks').fetchHashResponses[1])
}));

jest.mock('../api/getSports', () => ({
  getSports: jest
    .fn()
    .mockReturnValueOnce(require('../mocks').fetchSportsResp1)
    .mockReturnValueOnce(require('../mocks').fetchSportsResp2)
}));
```

Socket can be mocked by `global.WebSocket.setResponse(message, response)`:

```js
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

or mock it inside the `socketSend`:

```js
jest.mock('@namespace/socket', () => ({
  socketSend: jest.fn().mockImplementation(() =>
    Promise.resolve({
      data: {
        cashout_sum: 100
      }
    })
  )
}));
```

To test simple hooks you can use `renderHook` from `@testing-library/react`:

```js
const { result } = renderHook(() => useMatchPath(['/games/:id']));

expect(result.current).toEqual({});
```

And if you need to render hook with some context providers you can use our `renderHookWithProps` wrapper over `renderHook`:

with provider as a function (component):

```js
const { result } = global.renderHookWithProps({
  providers: [I18nProvider],
  // eslint-disable-next-line
  getHook: () => useContext(I18nContext)
});
```

with provider as an object (with React Provider and value):

```js
const { result } = global.renderHookWithProps({
  providers: [
    {
      providerComponent: DeviceContext.Provider,
      value: { screenWidth: '1920', screenHeight: '1080' }
    }
  ],
  getHook: () => useResizeObserver(ref)
});
```

For testing Actions use `act` from `@testing-library/react` and mock action result:

```js
const mockResult = {
  cmd: 'predictions/v1/tournament/euro2020',
  data: {
    method: 'GET'
  }
};

describe('@predictions/src/store/actions', () => {
  it('FETCH_REFERENCE', async () => {
    await act(() => action(types.FETCH_REFERENCE));
    expect(socketSend).toBeCalledWith(mockResult);
  });
});
```

`result` - value returned by your hook.

For localStorage mock based on `jest-localstorage-mock`:

```js
expect(localStorage.__STORE__.TRANSLATION_en).toBe(
  JSON.stringify({ wed: 'wed' })
);
```

Also, you can use `setLocalStorageValue` or `getLocalStorageValue` from `@namespace/helpers`:

```js
describe('deleteCriticalMessageStorage', () => {
  setLocalStorageValue(LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE, message);

  it('check deleted criticalMessage from storage', () => {
    expect(getLocalStorageValue(LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE)).toBe(
      message
    );
    deleteCriticalMessageStorage();
    expect(getLocalStorageValue(LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE)).toBe(
      undefined
    );
  });
});
```

On the same way you can check `setSessionStorageValue` and `getSessionStorageValue`.

## Testing Stores (Zustand)

We use custom store solution based on Zustand lib which has multiple access points to data and actions. Also, stores can be either static (without Provider) or dynamic, and testing of these two differs significantly the latter being more complex.

In common: ALL Zustand stores are wrapped in manual mock. It adds static `.get()` method, adds spies on static `.setState()` and `.getState()` methods and resets all stores to their initialData after each test. This mock is applied anew for each test file.

:information_source: If you call `jest.resetAllMocks()` or `jest.restoreAllMocks()` somewhere during tests this will remove this mock from ALL stores until the end of a current test file. Avoid doing this.

### Static stores

Note: see real life examples in `libs/sports/src/store/actions.test.js` file.

We treat our store as a robust solution and pretend it always works. This means we don't need to mock it and we can rely on it while testing business logic. For example, we can set data to actual store before test, call some action and see the result by getting data out of actual store. And this is one of the straight-forward strategies in testing.

Note on migration from context: we can't check `dispatch.toHaveBeenCalledWith()` because `setState()`, which is used instead of `dispatch`, can accept a callback function which is almost impossible to track. Instead, we should spy on actions and compare resulting state of actual store to some expected data.

Since we rely on comparing resulting store data we need our expected data to `.toStrictEqual()` to some store slice. For convenience, we have static helper method _`.get()` attached to each store during tests_ which accepts an array of strings with prop names to pick from store.

Example:

```js
expect(
  useSportsbookStore.get([
    'sportsBookHash',
    'sports',
    'isHeadGroupsLoaded',
    'headGroups',
    'headGroupsBySportId',
    'headGroupsDataLanguage',
    'sportDataState'
  ])
).toStrictEqual(stateSports);
```

:information_source: `.get()` method is not present in normal (non-test) code, it's a testing utility added by a manual mock.

:warning: It is imperative to use `.toStrictEqual()` over `.toMatchObject()` since the latter will pass if extra props are present in store.

Since store actions are static and are exported as an object we can easily spy on them:

```js
beforeAll(() => {
  jest.spyOn(sportsbookActions, 'SET_EVENT');
  jest.spyOn(sportsbookActions, 'SET_EVENTS');
  jest.spyOn(sportsbookActions, 'SET_EVENT_MARKETS');
  jest.spyOn(sportsbookActions, 'SET_TEASERS');
});

// be sure to access spied version via object or it will not work on destructured actions
expect(sportsbookActions.SET_EVENTS).toBeCalledWith({
  lineKey: 'topEvents',
  events: fetchEventsResp.result
});
```

To check the result of an action - check store slice to strictly equal to some expected data using `.get()`(see above).

To check store for single property you can use `.getState()`:

```js
expect(useSportsbookStore.getState().marketGroups).toStrictEqual([
  {
    marketGroupId: 30050,
    marketGroupName: 'Main',
    marketGroupMarkets: {}
  }
]);
```

### Mocking store data

Here you have two completely different ways to go.

1. Mock calls to store with specific data. Since store accepts selectors this may pose a challenge. The mocking could look like this:

```js
jest.mock('../../../../../../storeAdvFilter', () => ({
  useAdvFilterStore: jest.fn((arg) => {
    switch (arg) {
      case 'advFilter':
        return advFilter;
      case 'advFilterSports':
        return advFilterSports;
      default:
        return null;
    }
  })
}));
```

You'll need to add `case` for each arg store hook is called with. And this might not be a string at all. Also, store can be accessed via `.getState()`.

2. Setting all required data to actual store without mocking anything so everything that needs to take data will take it directly from store - as in real life. You can test hooks and component this way - this step is done instead of "classic mocking":

```js
it('should do some tests', async () => {
  // "mocking"
  useSportsbookStore.setState(partialState); // partial state is OK since state is reset before each test
  useSportsbookStore.setState(fullState, true); // make full reset providing full state

  // ... acting and asserting
});
```

## Dynamic stores

Here things get more complicated. We simply can't statically mock this kind of store because this store's instance and its methods exist inside context provider which is created at the time Provider renders. The solution here is a bit tricky - we should wrap the whole testing unit into `act(() => renderHookWithProps()` clause and provide the **real** Provider component which holds our store in question. For convenience, it's better to create helper function to render some hooks with specific provider(s) right in tests file.

Like this:

```js
const r = (getHook) =>
  global.renderHookWithProps({
    providers: [AdvFilterInnerProvider],
    getHook
  });
```

and use it like this:

```js
const { result } = r(() => useSetFetchedFilter());
```

The actual complex-case testing with dynamic stores may look like this:

```js
it('should update filter with new localized data', async () => {
  let result;

  // "Arrange"
  // mocking static store
  useAdvFilterStore
    .mockReturnValueOnce(advFilterUa)
    .mockReturnValueOnce(advFilterSports);
  // restoring previous mock
  useAdvFilterInnerCtxActions.mockImplementationOnce(
    jest.requireActual('../../store').useAdvFilterInnerCtxActions
  );

  await act(() => {
    ({ result } = r(() => {
      // creating actual dynamic store instance
      const { useStore: useAdvFilterInnerStore } = useContext(
        AdvFilterInnerContext
      );
      // *** mocking dynamic store *** - specifically the method via which hook in question is accessing its data
      useAdvFilterInnerStore.getState.mockReturnValueOnce(innerFilter);

      // "Act": the hook being tested
      useSetFetchedFilter();

      // don't forget to return the `result` above
      return useAdvFilterInnerStore;
    }));
  });

  // "Assert"
  expect(result.current.getState()).toStrictEqual(innerFilterUa);
});
```

:warning: Store instances "live" only inside single render. You CAN use `rerender` method returned from `renderHooks` to manipulate store instance, but you should NOT call `renderHookWithProps()` twice since the stores created in each render will be separate instances.

See `libs/sports/src/components/AdvancedFilter/components/AdvFilter/hooks/useSetFetchedFilter/index.test.js` for full tests example.
